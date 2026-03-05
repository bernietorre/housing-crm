import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";
import { addDays } from "date-fns";

const prisma = new PrismaClient();

async function main() {
  const superEmail = process.env.SUPERUSER_EMAIL ?? "bernardo@muttuo.mx";
  const superPassword = process.env.SUPERUSER_PASSWORD ?? "ChangeMe123!";

  await prisma.auditLog.deleteMany();
  await prisma.checklistItem.deleteMany();
  await prisma.checklistTemplate.deleteMany();
  await prisma.task.deleteMany();
  await prisma.note.deleteMany();
  await prisma.document.deleteMany();
  await prisma.authorization.deleteMany();
  await prisma.appraisal.deleteMany();
  await prisma.signing.deleteMany();
  await prisma.collection.deleteMany();
  await prisma.operation.deleteMany();
  await prisma.client.deleteMany();
  await prisma.bankProduct.deleteMany();
  await prisma.bank.deleteMany();
  await prisma.user.deleteMany();
  await prisma.office.deleteMany();

  const offices = await prisma.office.createMany({
    data: [
      { name: "Oficina Norte", city: "Ciudad de México", state: "CDMX", address: "Insurgentes 123", phone: "55 1111 2222" },
      { name: "Oficina Bajío", city: "Querétaro", state: "QRO", address: "Bernardo Quintana 456", phone: "442 123 4567" }
    ]
  });

  const [officeNorte, officeBajio] = await prisma.office.findMany();

  const superuser = await prisma.user.create({
    data: {
      name: "Bernardo Torre",
      email: superEmail,
      role: "SUPERUSER",
      officeId: officeNorte.id,
      password: await hash(superPassword, 10)
    }
  });

  const advisors = await prisma.user.createMany({
    data: [
      {
        name: "Ana Gómez",
        email: "ana.advisor@muttuo.mx",
        role: "ADVISOR",
        officeId: officeNorte.id,
        password: await hash("Advisor123!", 10)
      },
      {
        name: "Luis Ramírez",
        email: "luis.advisor@muttuo.mx",
        role: "ADVISOR",
        officeId: officeBajio.id,
        password: await hash("Advisor123!", 10)
      },
      {
        name: "María López",
        email: "maria.advisor@muttuo.mx",
        role: "ADVISOR",
        officeId: officeNorte.id,
        password: await hash("Advisor123!", 10)
      }
    ]
  });

  const advisorUsers = await prisma.user.findMany({ where: { role: "ADVISOR" } });

  const banks = await prisma.bank.createMany({
    data: [
      { name: "Banorte", executive: "Carlos Ruiz", contact: "carlos@banorte.mx", notes: "Preferente" },
      { name: "BBVA", executive: "Laura Cano", contact: "laura@bbva.mx", notes: "Digital" },
      { name: "Santander", executive: "Ricardo Mena", contact: "ricardo@santander.mx" },
      { name: "HSBC", executive: "Sofía Duarte", contact: "sofia@hsbc.mx" }
    ]
  });

  const bankRecords = await prisma.bank.findMany();

  for (const bank of bankRecords) {
    await prisma.bankProduct.createMany({
      data: [
        { bankId: bank.id, productType: "Hipoteca fija", rules: "Tasa fija", documents: "INE, comprobantes" },
        { bankId: bank.id, productType: "Cofinavit", rules: "Con INFONAVIT", documents: "Constancia" }
      ]
    });
  }

  const checklistTemplates = [];
  for (const bank of bankRecords) {
    checklistTemplates.push({
      bankId: bank.id,
      stage: 2,
      name: `Corridas ${bank.name}`,
      items: ["Precalificación", "Simulación", "Carta oferta"]
    });
  }
  await prisma.checklistTemplate.createMany({ data: checklistTemplates });

  for (let i = 1; i <= 20; i += 1) {
    const advisor = advisorUsers[i % advisorUsers.length];
    const bank = bankRecords[i % bankRecords.length];
    const client = await prisma.client.create({
      data: {
        name: `Cliente ${i}`,
        phone: `55 9000 00${i}`,
        email: `cliente${i}@example.com`,
        rfc: `RFC${i.toString().padStart(6, "0")}`,
        officeId: advisor.officeId
      }
    });

    const operations = await prisma.operation.createMany({
      data: [
        {
          clientId: client.id,
          ownerUserId: advisor.id,
          bankId: bank.id,
          stage: (i % 7) + 1,
          amount: 1500000 + i * 50000,
          folio: `OP-${1000 + i}`,
          estimatedSigningDate: addDays(new Date(), (i % 10) + 1)
        },
        ...(i % 2 === 0
          ? [
              {
                clientId: client.id,
                ownerUserId: advisor.id,
                bankId: bank.id,
                stage: ((i + 2) % 7) + 1,
                amount: 1800000 + i * 40000,
                folio: `OP-${2000 + i}`,
                estimatedSigningDate: addDays(new Date(), (i % 15) + 2)
              }
            ]
          : [])
      ]
    });

    const createdOperations = await prisma.operation.findMany({
      where: { clientId: client.id }
    });

    await prisma.client.update({
      where: { id: client.id },
      data: { primaryOperationId: createdOperations[0]?.id }
    });

    await prisma.task.createMany({
      data: [
        {
          title: "Revisar documentos",
          dueDate: addDays(new Date(), -1),
          ownerUserId: advisor.id,
          clientId: client.id,
          operationId: createdOperations[0]?.id
        },
        {
          title: "Actualizar expediente",
          dueDate: addDays(new Date(), 1),
          ownerUserId: advisor.id,
          clientId: client.id,
          operationId: createdOperations[0]?.id
        }
      ]
    });

    if (createdOperations[0]) {
      await prisma.authorization.create({
        data: {
          operationId: createdOperations[0].id,
          expiresAt: addDays(new Date(), 5),
          status: "vigente"
        }
      });

      await prisma.appraisal.create({
        data: {
          operationId: createdOperations[0].id,
          slaDate: addDays(new Date(), -2),
          deliveryDate: null,
          status: "pendiente"
        }
      });

      await prisma.signing.create({
        data: {
          operationId: createdOperations[0].id,
          signingDate: addDays(new Date(), 6),
          notary: "Notaría 3",
          status: "programada"
        }
      });
    }
  }

  await prisma.auditLog.create({
    data: {
      userId: superuser.id,
      action: "CREATE",
      entity: "Seed",
      entityId: superuser.id,
      summary: "Seed inicial con usuarios, bancos, oficinas y operaciones"
    }
  });
}

main()
  .catch(async (error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
