import type { Metadata } from "next"
import { transactions } from "@/lib/transactions"
import { ServiceDetail } from "@/components/service-detail"

export const metadata: Metadata = {
  title: "Commercial Receiverships",
  description:
    "Four decades of workout advisory, litigation and commercial receivership experience. Brad Scherer is a recognized Florida court-appointed receiver and expert witness in Federal and State Court.",
}

const receivershipSlugs = [
  "cityplace-south-tower",
  "square-one-industrial-complex-west-palm-beach-florida",
  "brandywine-office-complex-west-palm-beach-florida",
  "port-st-lucie-shopping-center-st-lucie-florida",
  "forest-hill-plaza-west-palm-beach-florida",
  "jefferson-plaza-ft-pierce-florida",
  "coca-cola-warehouse-leesburg-florida",
  "rampmaster-warehouse-vero-beach-florida",
]

export default function ReceivershipsPage() {
  const work = receivershipSlugs
    .map((slug) => transactions.find((t) => t.slug === slug))
    .filter((t): t is (typeof transactions)[number] => Boolean(t))

  return (
    <ServiceDetail
      hero={{
        eyebrow: "Commercial Receiverships",
        title: "The court-appointed receiver lenders and judges rely on",
        description:
          "When assets are at risk, we protect the collateral, stabilize operations and recover value — with the creditor's perspective and the operator's hands.",
        image: "/images/service-receiverships.jpg",
        imageAlt: "Large industrial warehouse with loading docks in Palm Beach County",
      }}
      intro={{
        eyebrow: "40 years of experience",
        heading: "Workout advisory, litigation and commercial receivership",
        paragraphs: [
          "Atlantic Western's principals have a 40-year track record of delivering specialized workout and commercial receivership services to banks, regulatory agencies, Wall Street-based institutional funds and financial firms; on assets throughout the United States with a primary emphasis in South Florida.",
          "Our backgrounds as bankers and work-out specialists give us the combination of a creditor's perspective together with extensive operating experience — allowing us to provide the most cost-effective solutions on all types of real estate including retail, office, industrial, land as well as multi-family and residential development projects.",
          "In 2012, Brad Scherer of Atlantic Western was the court appointed receiver for Sabadell Bank on an 87,000 sf warehouse property in Palm Beach County. After addressing many property issues, resolving the foreclosure and securing title in less than 12 months, Atlantic Western successfully brokered the asset sale for the bank.",
          "Brad Scherer, President of Atlantic Western, is an admitted and recognized expert in commercial real estate matters in both Federal Court as well as State Court, and an experienced Florida Court Appointed Receiver. To date, he has been nominated/appointed as a receiver in over 20 different cases and matters in State Court jurisdictions including Broward, Palm Beach, Martin & St. Lucie Counties in Florida.",
        ],
      }}
      highlights={[
        "Recognized expert in Federal and State Court proceedings",
        "Appointed or nominated as receiver in 20+ Florida cases",
        "Banker and workout backgrounds — a creditor's point of view",
        "Proven record executing precise court orders and mandates",
      ]}
      capabilities={{
        eyebrow: "The benefits of a court-appointed receiver",
        title: "What Atlantic Western provides when appointed",
        items: [
          "Protecting collateral from waste or destruction and preserving core value",
          "Coordinating forensic, audit and traditional accounting with CPA firms",
          "Managing cash flow to pay critical expenses within approved budgets",
          "Comprehensive analysis of operations, management and areas of exposure",
          "Vendor, sub-contractor and employee engagement and supervision",
          "Identifying and addressing code enforcement and permitting issues",
          "Preventative and critical maintenance, repairs and construction services",
          "Development entitlement preservation and commercial tenant build-outs",
          "Securing deposits, aggressive rent collection and tenant relations",
          "New tenant leasing, value enhancement and detailed monthly reporting",
        ],
      }}


      secondaryImage={{
        src: "/images/service-receiverships-condo.jpg",
        alt: "Luxury high-rise condominium tower at dusk in Palm Beach County",
        caption:
          "Engaged by Scotia Bank on a $119mm foreclosure of a 420-unit condominium — Atlantic Western secured title, served on the Condo Board, repositioned the asset and assisted the lender's bulk-sale recovery.",
      }}
      customBand={
        <div className="max-w-4xl mx-auto">
          <h3 className="font-serif text-2xl font-semibold text-foreground">BRADLEY A. SCHERER</h3>
          <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-accent">SELECTED RECEIVERSHIP & EXPERT WITNESS EXPERIENCE</p>
          <p className="mt-4 font-semibold text-foreground">Noteworthy Appointments & Nominations</p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-2 pr-4 font-semibold">Year / Case</th>
                  <th className="py-2 pr-4 font-semibold">County / Court</th>
                  <th className="py-2 pr-4 font-semibold">Matter</th>
                  <th className="py-2 font-semibold">Role</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                <tr className="border-b border-border/50"><td className="py-2 pr-4">2013 502009CA028067XXXXMBP</td><td className="py-2 pr-4">PALM BEACH COUNTY</td><td className="py-2 pr-4">T. McCARTHY/E. FINE RESIDENTIAL PUD</td><td className="py-2">RECEIVER/MONITOR</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">2012 5020128CA008373XXXXMBAF</td><td className="py-2 pr-4">PALM BEACH COUNTY</td><td className="py-2 pr-4">JANIS BRUSTARES KEYSER INDUSTRIAL</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">2011 10-11704 CACE (11)</td><td className="py-2 pr-4">BROWARD COUNTY</td><td className="py-2 pr-4">JEFFREY STREIFELD OFFICE</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">2010</td><td className="py-2 pr-4">MARTIN COUNTY</td><td className="py-2 pr-4">MCDONALD HOPKINS LAND</td><td className="py-2">RECEIVERSHIP JONES WALKER</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">2010 502008 CA 40056 (AW)</td><td className="py-2 pr-4">PALM BEACH COUNTY</td><td className="py-2 pr-4">MEENU SASSER INDUSTRIAL</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">2009</td><td className="py-2 pr-4">PALM BEACH COUNTY</td><td className="py-2 pr-4">STEARNS WEAVER OFFICE</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">2009</td><td className="py-2 pr-4">PALM BEACH COUNTY</td><td className="py-2 pr-4">JONES FOSTER INDUSTRIAL</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">2008</td><td className="py-2 pr-4">PALM BEACH COUNTY</td><td className="py-2 pr-4">ENTERPRISE BANK APARTMENT</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">2008</td><td className="py-2 pr-4">MARTIN COUNTY</td><td className="py-2 pr-4">MCDONALD HOPKINS RETAIL</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">2007-8</td><td className="py-2 pr-4">PALM BEACH COUNTY</td><td className="py-2 pr-4">NASON GILDAN CONDOMINIUM</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">2000 CL-004627-AW</td><td className="py-2 pr-4">PALM BEACH COUNTY</td><td className="py-2 pr-4">WALTER COLBATH OFFICE</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">1999 97-7244-CA-RWP</td><td className="py-2 pr-4">LEE COUNTY CIRCUIT</td><td className="py-2 pr-4">WILLIAM MCIVER RETAIL</td><td className="py-2">EXPERT WITNESS</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">1998 98-868-CA-09</td><td className="py-2 pr-4">ST. LUCIE CIRCUIT</td><td className="py-2 pr-4">SCOTT KENNEY INDUSTRIAL</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">1997 CL-96-7830</td><td className="py-2 pr-4">PALM BEACH COUNTY</td><td className="py-2 pr-4">JAMES CARLISLE RETAIL</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">1997 97-321-CA-09</td><td className="py-2 pr-4">ST. LUCIE CIRCUIT</td><td className="py-2 pr-4">SCOTT KENNEY RETAIL</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">1997 97-261-CA-09</td><td className="py-2 pr-4">ST. LUCIE CIRCUIT</td><td className="py-2 pr-4">SCOTT KENNEY RETAIL</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">1994 CL-93-10478-AI</td><td className="py-2 pr-4">PALM BEACH CIRCUIT</td><td className="py-2 pr-4">LUCY BROWN INDUSTRIAL</td><td className="py-2">RECEIVERSHIP</td></tr>
                <tr className="border-b border-border/50"><td className="py-2 pr-4">1991-5</td><td className="py-2 pr-4">FEDERAL BANKRUPTCY</td><td className="py-2 pr-4">TAMPA/ORLANDO/FT. LAUD (NUMEROUS)</td><td className="py-2">EXPERT WITNESS / VALUATION</td></tr>
              </tbody>
            </table>
          </div>
          <div className="mt-8 space-y-3 text-sm leading-relaxed text-muted-foreground">
            <p>For more information or to contract Atlantic Western Companies as a Court Appointed Receiver in Florida please contact us by phone or through our website.</p>
            <p>For specific examples of Atlantic Western’s Commercial Receivership experience please refer to the Experience Section of this website.</p>
          </div>
        </div>
      }
      work={{
        eyebrow: "Representative work",
        title: "Selected receivership & workout engagements",
        viewAllHref: "/experience",
        viewAllLabel: "View all experience",
        transactions: work,
      }}
      cta={{
        eyebrow: "Facing a distressed asset or litigation?",
        title: "Engage a proven Florida court-appointed receiver",
        description:
          "Atlantic Western brings the legal knowledge, operating experience and creditor perspective to protect collateral, stabilize assets and recover value.",
      }}
    />
  )
}
