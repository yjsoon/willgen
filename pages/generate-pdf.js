import React from "react";
import { useAppContext } from "../contexts/AppContext";

import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  PDFViewer,
} from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    padding: 60,
    fontSize: 11,
    fontFamily: "Times-Roman",
    lineHeight: 1.6,
  },
  title: {
    fontSize: 16,
    textAlign: "center",
    fontFamily: "Times-Bold",
    marginBottom: 10,
    textDecoration: "underline",
  },
  subtitle: {
    fontSize: 12,
    textAlign: "center",
    marginBottom: 20,
  },
  sectionHeading: {
    fontSize: 12,
    fontFamily: "Times-Bold",
    marginTop: 16,
    marginBottom: 6,
    textDecoration: "underline",
  },
  paragraph: {
    marginBottom: 8,
    textAlign: "justify",
  },
  bold: {
    fontFamily: "Times-Bold",
  },
  italic: {
    fontFamily: "Times-Italic",
  },
  clauseNumber: {
    fontFamily: "Times-Bold",
    marginRight: 6,
  },
  clauseContainer: {
    flexDirection: "row",
    marginBottom: 8,
  },
  clauseContent: {
    flex: 1,
    textAlign: "justify",
  },
  indented: {
    marginLeft: 24,
    marginBottom: 6,
    textAlign: "justify",
  },
  signatureLine: {
    borderBottomWidth: 1,
    borderBottomColor: "#000",
    width: 250,
    marginTop: 40,
    marginBottom: 4,
  },
  signatureLabel: {
    fontSize: 10,
    marginBottom: 20,
  },
  signatureSection: {
    marginTop: 30,
  },
  witnessSection: {
    marginTop: 20,
  },
  witnessBox: {
    borderWidth: 1,
    borderColor: "#000",
    padding: 16,
    marginTop: 10,
    marginBottom: 10,
  },
  appendixTitle: {
    fontSize: 14,
    textAlign: "center",
    fontFamily: "Times-Bold",
    marginBottom: 16,
    textDecoration: "underline",
  },
  table: {
    marginTop: 8,
    marginBottom: 12,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    paddingVertical: 4,
  },
  tableHeader: {
    flexDirection: "row",
    borderBottomWidth: 2,
    borderBottomColor: "#000",
    paddingVertical: 4,
  },
  tableCell: {
    flex: 1,
    paddingHorizontal: 4,
    fontSize: 10,
  },
  tableCellBold: {
    flex: 1,
    paddingHorizontal: 4,
    fontSize: 10,
    fontFamily: "Times-Bold",
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 60,
    right: 60,
    textAlign: "center",
    fontSize: 9,
    color: "#666",
  },
});

const formatAddress = (obj) => {
  const parts = [obj.address1, obj.address2, obj.country, obj.postal].filter(
    (p) => p && p.trim()
  );
  return parts.join(", ");
};

const WillDocument = ({
  author,
  executors,
  beneficiaries,
  properties,
  moneys,
  assets,
  guardians,
  hasGuardians,
  advisors,
}) => {
  const mainExecutor = executors[0];
  const altExecutor = executors[1];
  const today = new Date();
  const dateStr = `${today.getDate()} ${today.toLocaleString("en-SG", {
    month: "long",
  })} ${today.getFullYear()}`;

  let clauseNum = 1;

  const propertiesWithBeneficiary = properties.filter(
    (p) => p.beneficiary && p.address1
  );
  const moneysWithBeneficiary = moneys.filter(
    (m) => m.beneficiary && m.money
  );

  return (
    <Document>
      {/* MAIN WILL */}
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>LAST WILL AND TESTAMENT</Text>
        <Text style={styles.subtitle}>
          of {author.name} ({author.idType} {author.identification})
        </Text>

        {/* Preamble */}
        <Text style={styles.paragraph}>
          This is the Last Will and Testament of me,{" "}
          <Text style={styles.bold}>{author.name}</Text> ({author.idType}{" "}
          {author.identification})
          {author.dateOfBirth ? `, born on ${author.dateOfBirth}` : ""}, of{" "}
          {formatAddress(author)}
          {author.maritalStatus
            ? `, ${author.maritalStatus.toLowerCase()}`
            : ""}
          , made this {dateStr}.
        </Text>

        {/* Clause 1: Revocation */}
        {author.revokesPreviousWills !== false && (
          <View style={styles.clauseContainer}>
            <Text style={styles.clauseNumber}>{clauseNum++}.</Text>
            <Text style={styles.clauseContent}>
              I hereby revoke all former Wills, Codicils and Testamentary
              Dispositions made by me and declare this to be my Last Will and
              Testament.
            </Text>
          </View>
        )}

        {/* Clause: Executor Appointment */}
        <View style={styles.clauseContainer}>
          <Text style={styles.clauseNumber}>{clauseNum++}.</Text>
          <View style={styles.clauseContent}>
            <Text>
              I appoint{" "}
              <Text style={styles.bold}>{mainExecutor.name}</Text> (
              {mainExecutor.idType} {mainExecutor.identification}), of{" "}
              {formatAddress(mainExecutor)}, to be the Executor and Trustee of
              this my Will.
            </Text>
            {altExecutor && altExecutor.name && (
              <Text style={{ marginTop: 6 }}>
                In the event that {mainExecutor.name} is unable or unwilling to
                act as Executor and Trustee, I appoint{" "}
                <Text style={styles.bold}>{altExecutor.name}</Text> (
                {altExecutor.idType} {altExecutor.identification}), of{" "}
                {formatAddress(altExecutor)}, to be the alternative Executor and
                Trustee of this my Will.
              </Text>
            )}
          </View>
        </View>

        {/* Clause: Property Bequests */}
        {propertiesWithBeneficiary.length > 0 && (
          <View style={styles.clauseContainer}>
            <Text style={styles.clauseNumber}>{clauseNum++}.</Text>
            <View style={styles.clauseContent}>
              <Text>
                I give, devise and bequeath my immovable property/properties as
                follows:
              </Text>
              {propertiesWithBeneficiary.map((prop, i) => (
                <Text key={i} style={styles.indented}>
                  ({String.fromCharCode(97 + i)}) My property at{" "}
                  {formatAddress(prop)} to{" "}
                  <Text style={styles.bold}>{prop.beneficiary}</Text>.
                </Text>
              ))}
            </View>
          </View>
        )}

        {/* Clause: Sum of Money Bequests */}
        {moneysWithBeneficiary.length > 0 && (
          <View style={styles.clauseContainer}>
            <Text style={styles.clauseNumber}>{clauseNum++}.</Text>
            <View style={styles.clauseContent}>
              <Text>
                I give and bequeath the following sums of money:
              </Text>
              {moneysWithBeneficiary.map((mon, i) => (
                <Text key={i} style={styles.indented}>
                  ({String.fromCharCode(97 + i)}) The sum of SGD{" "}
                  {Number(mon.money).toLocaleString()} to{" "}
                  <Text style={styles.bold}>{mon.beneficiary}</Text>.
                </Text>
              ))}
            </View>
          </View>
        )}

        {/* Clause: Residuary Estate */}
        <View style={styles.clauseContainer}>
          <Text style={styles.clauseNumber}>{clauseNum++}.</Text>
          <View style={styles.clauseContent}>
            <Text>
              Subject to the payment of my just debts, funeral and testamentary
              expenses, I give, devise and bequeath all my residuary estate
              (including any property or money not effectively disposed of by
              this Will or any Codicil hereto) to the following persons in the
              shares specified:
            </Text>
            {beneficiaries
              .filter((b) => b.name && b.share)
              .map((ben, i) => (
                <Text key={i} style={styles.indented}>
                  ({String.fromCharCode(97 + i)}){" "}
                  <Text style={styles.bold}>{ben.name}</Text> (
                  {ben.idType} {ben.identification}), my {ben.relationship},{" "}
                  of {formatAddress(ben)} — {ben.share}% ({ben.share} per
                  cent).
                </Text>
              ))}
          </View>
        </View>

        {/* Clause: Survivorship */}
        <View style={styles.clauseContainer}>
          <Text style={styles.clauseNumber}>{clauseNum++}.</Text>
          <Text style={styles.clauseContent}>
            In the event any of the beneficiaries referred to herein shall
            predecease me, his or her share shall be given to the surviving
            beneficiary or beneficiaries in equal shares.
          </Text>
        </View>

        {/* Clause: Guardianship */}
        {hasGuardians && guardians && guardians.length > 0 && (
          <View style={styles.clauseContainer}>
            <Text style={styles.clauseNumber}>{clauseNum++}.</Text>
            <View style={styles.clauseContent}>
              <Text>
                I appoint the following person(s) as legal guardian(s) of my
                minor children (below the age of 21 years) in the event of my
                death:
              </Text>
              {guardians
                .filter((g) => g.name)
                .map((guardian, i) => (
                  <Text key={i} style={styles.indented}>
                    ({String.fromCharCode(97 + i)}){" "}
                    <Text style={styles.bold}>{guardian.name}</Text> (
                    {guardian.idType} {guardian.identification}), my{" "}
                    {guardian.relationship}, of {formatAddress(guardian)}.
                  </Text>
                ))}
            </View>
          </View>
        )}

        {/* Clause: Funeral Instructions */}
        {(author.religion || author.instructions) && (
          <View style={styles.clauseContainer}>
            <Text style={styles.clauseNumber}>{clauseNum++}.</Text>
            <View style={styles.clauseContent}>
              <Text>
                I express my wish that my funeral be conducted according to{" "}
                {author.religion || "my"} rites and customs
                {author.instructions
                  ? `, and that my remains be ${author.instructions.toLowerCase()}`
                  : ""}
                .
              </Text>
              <Text style={{ ...styles.italic, marginTop: 4, fontSize: 10 }}>
                (Note: Funeral instructions are not legally binding but serve as
                a guide to the Executor.)
              </Text>
            </View>
          </View>
        )}

        {/* Attestation clause */}
        <View style={styles.signatureSection}>
          <Text style={styles.paragraph}>
            IN WITNESS WHEREOF I have hereunto set my hand to this my Last Will
            and Testament on this {dateStr}.
          </Text>

          <View style={styles.signatureLine} />
          <Text style={styles.signatureLabel}>
            Signed by the abovenamed Testator,{" "}
            <Text style={styles.bold}>{author.name}</Text>
          </Text>

          <View style={styles.witnessSection}>
            <Text style={styles.paragraph}>
              SIGNED by the abovenamed Testator as{" "}
              {author.gender === "Male" ? "his" : author.gender === "Female" ? "her" : "their"}{" "}
              Last Will and Testament in the joint presence of us, both present
              at the same time, who at{" "}
              {author.gender === "Male" ? "his" : author.gender === "Female" ? "her" : "their"}{" "}
              request and in{" "}
              {author.gender === "Male" ? "his" : author.gender === "Female" ? "her" : "their"}{" "}
              presence and in the presence of each other have hereunto
              subscribed our names as witnesses:
            </Text>

            <View style={styles.witnessBox}>
              <Text style={{ ...styles.bold, marginBottom: 6 }}>
                Witness 1:
              </Text>
              <View style={styles.signatureLine} />
              <Text style={styles.signatureLabel}>Signature</Text>
              <Text style={{ marginBottom: 4 }}>
                Name: ____________________________________
              </Text>
              <Text style={{ marginBottom: 4 }}>
                NRIC/Passport No.: ____________________________________
              </Text>
              <Text style={{ marginBottom: 4 }}>
                Address: ____________________________________
              </Text>
              <Text>
                Date: ____________________________________
              </Text>
            </View>

            <View style={styles.witnessBox}>
              <Text style={{ ...styles.bold, marginBottom: 6 }}>
                Witness 2:
              </Text>
              <View style={styles.signatureLine} />
              <Text style={styles.signatureLabel}>Signature</Text>
              <Text style={{ marginBottom: 4 }}>
                Name: ____________________________________
              </Text>
              <Text style={{ marginBottom: 4 }}>
                NRIC/Passport No.: ____________________________________
              </Text>
              <Text style={{ marginBottom: 4 }}>
                Address: ____________________________________
              </Text>
              <Text>
                Date: ____________________________________
              </Text>
            </View>
          </View>
        </View>

        <Text style={styles.footer}>
          Page 1 — Last Will and Testament of {author.name}
        </Text>
      </Page>

      {/* APPENDIX PAGE — Asset Details & Additional Instructions */}
      {(assets.some((a) => a.name) ||
        author.additionalInstructions ||
        (advisors && advisors.some((a) => a.name))) && (
        <Page size="A4" style={styles.page}>
          <Text style={styles.appendixTitle}>
            APPENDIX — Asset Details &amp; Additional Instructions
          </Text>
          <Text style={styles.paragraph}>
            This appendix forms part of the Last Will and Testament of{" "}
            <Text style={styles.bold}>{author.name}</Text> ({author.idType}{" "}
            {author.identification}), dated {dateStr}. The information below is
            provided to assist the Executor in locating and administering the
            estate. The contents of this appendix are not legally binding.
          </Text>

          {assets.some((a) => a.name) && (
            <>
              <Text style={styles.sectionHeading}>Asset Details</Text>
              <View style={styles.table}>
                <View style={styles.tableHeader}>
                  <Text style={styles.tableCellBold}>Asset Name</Text>
                  <Text style={styles.tableCellBold}>Category</Text>
                  <Text style={styles.tableCellBold}>Value (SGD)</Text>
                  <Text
                    style={{
                      ...styles.tableCellBold,
                      flex: 2,
                    }}
                  >
                    Description / Location
                  </Text>
                </View>
                {assets
                  .filter((a) => a.name)
                  .map((asset, i) => (
                    <View style={styles.tableRow} key={i}>
                      <Text style={styles.tableCell}>{asset.name}</Text>
                      <Text style={styles.tableCell}>{asset.category}</Text>
                      <Text style={styles.tableCell}>
                        {asset.value
                          ? Number(asset.value).toLocaleString()
                          : "-"}
                      </Text>
                      <Text style={{ ...styles.tableCell, flex: 2 }}>
                        {asset.description || "-"}
                      </Text>
                    </View>
                  ))}
              </View>
            </>
          )}

          {advisors && advisors.some((a) => a.name) && (
            <>
              <Text style={styles.sectionHeading}>Professional Advisors</Text>
              <View style={styles.table}>
                <View style={styles.tableHeader}>
                  <Text style={styles.tableCellBold}>Name</Text>
                  <Text style={styles.tableCellBold}>Profession</Text>
                  <Text style={styles.tableCellBold}>Company / Firm</Text>
                  <Text style={styles.tableCellBold}>Contact</Text>
                </View>
                {advisors
                  .filter((a) => a.name)
                  .map((advisor, i) => (
                    <View style={styles.tableRow} key={i}>
                      <Text style={styles.tableCell}>{advisor.name}</Text>
                      <Text style={styles.tableCell}>{advisor.profession}</Text>
                      <Text style={styles.tableCell}>{advisor.company}</Text>
                      <Text style={styles.tableCell}>{advisor.contact}</Text>
                    </View>
                  ))}
              </View>
            </>
          )}

          {author.additionalInstructions && (
            <>
              <Text style={styles.sectionHeading}>
                Additional Instructions
              </Text>
              <Text style={styles.paragraph}>
                {author.additionalInstructions}
              </Text>
            </>
          )}

          <Text style={styles.footer}>
            Appendix — Last Will and Testament of {author.name}
          </Text>
        </Page>
      )}
    </Document>
  );
};

const GeneratePDF = () => {
  const {
    author,
    executors,
    beneficiaries,
    properties,
    moneys,
    assets,
    guardians,
    hasGuardians,
    advisors,
  } = useAppContext();

  return (
    <div style={{ width: "100%", height: "90vh" }}>
      <PDFViewer width="100%" height="100%">
        <WillDocument
          author={author}
          executors={executors}
          beneficiaries={beneficiaries}
          properties={properties}
          moneys={moneys}
          assets={assets}
          guardians={guardians}
          hasGuardians={hasGuardians}
          advisors={advisors}
        />
      </PDFViewer>
    </div>
  );
};

export default GeneratePDF;
