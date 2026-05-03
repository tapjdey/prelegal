"use client";

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import { NdaFormData } from "../types/nda";
import {
  formatDate,
  mndaTermLabel,
  confidentialityTermLabel,
  fillStandardTerms,
} from "../lib/nda-content";

const styles = StyleSheet.create({
  page: {
    paddingTop: 60,
    paddingBottom: 60,
    paddingLeft: 72,
    paddingRight: 72,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#111",
    lineHeight: 1.5,
  },
  title: {
    fontSize: 16,
    fontFamily: "Helvetica-Bold",
    textAlign: "center",
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    textAlign: "center",
    marginBottom: 12,
    marginTop: 16,
  },
  intro: {
    fontSize: 9,
    color: "#555",
    marginBottom: 16,
    lineHeight: 1.5,
  },
  table: {
    marginBottom: 16,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 0.5,
    borderBottomColor: "#ccc",
  },
  tableHeaderCell: {
    flex: 1,
    padding: 6,
    fontFamily: "Helvetica-Bold",
    fontSize: 9,
    backgroundColor: "#f5f5f5",
    borderRightWidth: 0.5,
    borderRightColor: "#ccc",
    textAlign: "center",
  },
  tableCell: {
    flex: 1,
    padding: 6,
    fontSize: 9,
    borderRightWidth: 0.5,
    borderRightColor: "#ccc",
    textAlign: "center",
  },
  tableLabelCell: {
    width: "33%",
    padding: 6,
    fontFamily: "Helvetica-Bold",
    fontSize: 9,
    backgroundColor: "#f5f5f5",
    borderRightWidth: 0.5,
    borderRightColor: "#ccc",
  },
  tableValueCell: {
    width: "67%",
    padding: 6,
    fontSize: 9,
  },
  tableLabelSmall: {
    fontSize: 8,
    color: "#777",
    fontFamily: "Helvetica",
  },
  signatureBlank: {
    height: 20,
  },
  paragraph: {
    marginBottom: 10,
    fontSize: 10,
    lineHeight: 1.6,
  },
  footer: {
    fontSize: 8,
    color: "#777",
    marginTop: 20,
  },
  borderWrapper: {
    borderWidth: 0.5,
    borderColor: "#ccc",
    marginBottom: 4,
  },
});

function renderTermParagraphs(data: NdaFormData) {
  return fillStandardTerms(data)
    .split("\n\n")
    .map((para, i) => (
      <Text key={i} style={styles.paragraph}>
        {para.replace(/\*\*([^*]+)\*\*/g, "$1")}
      </Text>
    ));
}

interface NdaPdfDocumentProps {
  data: NdaFormData;
}

export function NdaPdfDocument({ data }: NdaPdfDocumentProps) {
  return (
    <Document title="Mutual Non-Disclosure Agreement">
      {/* Cover Page */}
      <Page size="LETTER" style={styles.page}>
        <Text style={styles.title}>Mutual Non-Disclosure Agreement</Text>

        <Text style={styles.intro}>
          This Mutual Non-Disclosure Agreement (the "MNDA") consists of: (1) this Cover Page
          and (2) the Common Paper Mutual NDA Standard Terms Version 1.0 identical to those
          posted at commonpaper.com/standards/mutual-nda/1.0. Any modifications of the Standard
          Terms should be made on the Cover Page, which will control over conflicts with the
          Standard Terms.
        </Text>

        {/* Cover Terms Table */}
        <View style={styles.borderWrapper}>
          <CoverRow label="Purpose" sublabel="How Confidential Information may be used" value={data.purpose} />
          <CoverRow label="Effective Date" value={formatDate(data.effectiveDate)} />
          <CoverRow label="MNDA Term" sublabel="The length of this MNDA" value={mndaTermLabel(data)} />
          <CoverRow
            label="Term of Confidentiality"
            sublabel="How long Confidential Information is protected"
            value={confidentialityTermLabel(data)}
          />
          <CoverRow
            label="Governing Law & Jurisdiction"
            value={`Governing Law: ${data.governingLaw || "[Fill in state]"}\nJurisdiction: ${data.jurisdiction || "[Fill in jurisdiction]"}`}
          />
          {data.modifications ? (
            <CoverRow label="MNDA Modifications" value={data.modifications} />
          ) : null}
        </View>

        <Text style={{ fontSize: 9, marginBottom: 12 }}>
          By signing this Cover Page, each party agrees to enter into this MNDA as of the
          Effective Date.
        </Text>

        {/* Signature Table */}
        <View style={[styles.borderWrapper, styles.table]}>
          <View style={styles.tableRow}>
            <View style={[styles.tableLabelCell, { width: "25%" }]}>
              <Text> </Text>
            </View>
            <View style={[styles.tableHeaderCell, { width: "37.5%" }]}>
              <Text>{data.party1.company || "PARTY 1"}</Text>
            </View>
            <View style={[styles.tableHeaderCell, { width: "37.5%", borderRightWidth: 0 }]}>
              <Text>{data.party2.company || "PARTY 2"}</Text>
            </View>
          </View>
          <SigRow label="Signature" value1="" value2="" isBlank />
          <SigRow label="Print Name" value1={data.party1.signatoryName} value2={data.party2.signatoryName} />
          <SigRow label="Title" value1={data.party1.title} value2={data.party2.title} />
          <SigRow label="Company" value1={data.party1.company} value2={data.party2.company} />
          <SigRow
            label={"Notice Address\n(email or postal)"}
            value1={data.party1.noticeAddress}
            value2={data.party2.noticeAddress}
          />
          <SigRow label="Date" value1="" value2="" isBlank isLast />
        </View>

        <Text style={styles.footer}>
          Common Paper Mutual Non-Disclosure Agreement (Version 1.0) free to use under CC BY 4.0.
        </Text>
      </Page>

      {/* Standard Terms Page */}
      <Page size="LETTER" style={styles.page}>
        <Text style={styles.sectionTitle}>Standard Terms</Text>
        {renderTermParagraphs(data)}
        <Text style={styles.footer}>
          Common Paper Mutual Non-Disclosure Agreement Version 1.0 free to use under CC BY 4.0.
        </Text>
      </Page>
    </Document>
  );
}

function CoverRow({
  label,
  sublabel,
  value,
}: {
  label: string;
  sublabel?: string;
  value: string;
}) {
  return (
    <View style={[styles.tableRow, { borderTopWidth: 0 }]}>
      <View style={styles.tableLabelCell}>
        <Text>{label}</Text>
        {sublabel && <Text style={styles.tableLabelSmall}>{sublabel}</Text>}
      </View>
      <View style={[styles.tableValueCell, { borderRightWidth: 0 }]}>
        <Text>{value}</Text>
      </View>
    </View>
  );
}

function SigRow({
  label,
  value1,
  value2,
  isBlank,
  isLast,
}: {
  label: string;
  value1: string;
  value2: string;
  isBlank?: boolean;
  isLast?: boolean;
}) {
  return (
    <View style={[styles.tableRow, isLast ? { borderBottomWidth: 0 } : {}]}>
      <View style={[styles.tableLabelCell, { width: "25%" }]}>
        <Text>{label}</Text>
      </View>
      <View style={[styles.tableCell, { width: "37.5%" }]}>
        {isBlank ? <View style={styles.signatureBlank} /> : <Text>{value1}</Text>}
      </View>
      <View style={[styles.tableCell, { width: "37.5%", borderRightWidth: 0 }]}>
        {isBlank ? <View style={styles.signatureBlank} /> : <Text>{value2}</Text>}
      </View>
    </View>
  );
}
