import { ImageResponse } from "next/og";
import { guides } from "@/lib/pinterest-guides";
export async function GET(_request:Request,{params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const g=guides.find(x=>x.slug===slug);
 if(!g)return new Response("Not found",{status:404});
 return new ImageResponse(<div style={{display:"flex",flexDirection:"column",width:"100%",height:"100%",background:g.color,padding:65,color:"#fff9ed",fontFamily:"sans-serif",justifyContent:"space-between"}}><div style={{display:"flex",fontSize:38,letterSpacing:6,fontWeight:700}}>GIFTLY • GIFT GUIDE</div><div style={{display:"flex",flexDirection:"column",border:"3px solid #fff9ed",borderRadius:42,padding:55,background:"#fff9ed",color:g.color}}><div style={{display:"flex",fontSize:116,fontWeight:800}}>{g.ideas.length}</div><div style={{display:"flex",fontSize:78,fontWeight:800,lineHeight:1.08}}>{g.label}</div><div style={{display:"flex",marginTop:48,fontSize:35,lineHeight:1.3}}>{g.description}</div></div><div style={{display:"flex",flexDirection:"column",gap:14}}><div style={{display:"flex",fontSize:42,fontWeight:700}}>Find your next thoughtful gift</div><div style={{display:"flex",fontSize:34}}>giftly.site</div></div></div>,{width:1000,height:1500});
}
