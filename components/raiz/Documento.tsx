import { Inter, Prata, Italiana, Jost } from "next/font/google";
import Script from "next/script";
import "@/app/globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Tipografías de marca 2027
const prata = Prata({ variable: "--font-prata", weight: "400", subsets: ["latin"], display: "swap" });
const italiana = Italiana({ variable: "--font-italiana", weight: "400", subsets: ["latin"], display: "swap" });
const jost = Jost({ variable: "--font-jost", weight: ["300", "400", "500"], subsets: ["latin"], display: "swap" });

// Íconos Material Symbols: el sitio carga solo los que usa (≈19 KB en vez de ≈4 MB).
// Si agregas un ícono nuevo al sitio, súmalo aquí (orden alfabético, lo exige Google).
const ICONOS_SITIO = "accessibility,account_tree,add,ads_click,agriculture,analytics,apps,architecture,arrow_back,arrow_forward,arrow_outward,article,auto_awesome,auto_stories,badge,bar_chart,bed,block,bolt,box,branding_watermark,cached,calculate,calendar_month,calendar_today,campaign,category,chat,chat_bubble,check,chevron_left,chevron_right,close,code,content_copy,conversion_path,crown,css,dark_mode,dashboard,dashboard_customize,database,description,design_services,devices,diamond,directions_bike,directions_car,dns,download,draft,draw,eco,edit,edit_note,email,enterprise,expand_more,explore,favorite,filter_alt,flag,floor,format_color_fill,format_quote,forum,fullscreen,gesture,graphic_eq,grid_on,grid_view,group,group_work,groups,handshake,hearing,help,help_outline,hexagon,history,hive,home,html,http,hub,image,insights,inventory,inventory_2,language,layers,local_activity,local_hospital,local_shipping,location_on,location_searching,login,loyalty,mail,map,menu,menu_book,mic,mobile,monitoring,mouse,move_up,movie,my_location,open_in_new,package,palette,pause,person,pets,phone_android,photo_camera,photo_library,pie_chart,pin_drop,play_arrow,print,psychology,public,query_stats,quiz,radio,receipt_long,recommend,recycling,request_quote,resize,restaurant_menu,schedule,schema,school,science,script,search,search_off,security,select,self_improvement,sell,send,share_location,shopping_bag,shopping_basket,shopping_cart,smart_toy,smartphone,sos,spa,speed,sports_motorsports,store,storefront,straighten,style,support_agent,swipe,sync,tab,tag,target,texture,theater_comedy,timer,touch_app,translate,travel_explore,trending_up,troubleshoot,tune,uppercase,verified,videocam,waves,waving_hand,web,widgets,wifi_off,work,work_history";
const EJES = "opsz,wght,FILL,GRAD@24,400,0,0";
const urlIconos = (todos: boolean) =>
  `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:${EJES}${todos ? "" : `&icon_names=${ICONOS_SITIO}`}&display=block`;

// <html> y <body> compartidos por el sitio (/ y /en) y el cotizador: fuentes, íconos y analítica.
export function Documento({
  lang,
  children,
  esquemas = [],
  todosLosIconos = false,
}: {
  lang: string;
  children: React.ReactNode;
  esquemas?: object[];
  /** El cotizador lee íconos desde Supabase, así que necesita la fuente completa (≈320 KB). */
  todosLosIconos?: boolean;
}) {
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href={urlIconos(todosLosIconos)}
        />
        {esquemas.map((e, i) => (
          <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(e) }} />
        ))}
      </head>
      <body className={`${inter.variable} ${prata.variable} ${italiana.variable} ${jost.variable} font-sans`} suppressHydrationWarning>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-XVXD65J4D0" strategy="lazyOnload" />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XVXD65J4D0');
          `}
        </Script>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-NGSLWJ7P');
          `}
        </Script>
        <Script src="https://t.contentsquare.net/uxa/8881a037ab792.js" strategy="lazyOnload" />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NGSLWJ7P"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {children}
      </body>
    </html>
  );
}
