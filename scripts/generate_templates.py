"""Generate DECKLUMA editable PowerPoint starter decks. Install python-pptx first."""
from pathlib import Path
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR
from pptx.util import Inches,Pt

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/"assets"/"templates"
PRODUCTS=[
("corporate-profile-annual-review","Corporate Profile & Annual Review","BUSINESS"),
("executive-strategy-blueprint","Executive Strategy Blueprint","BUSINESS"),
("operations-playbook","Operations Playbook","BUSINESS"),
("venture-launch-pitch","Venture Launch Pitch","PITCH DECK"),
("investor-growth-narrative","Investor Growth Narrative","PITCH DECK"),
("saas-fundraising-deck","SaaS Fundraising Deck","PITCH DECK"),
("ai-product-automation","AI Product Automation","TECHNOLOGY"),
("digital-transformation-roadmap","Digital Transformation Roadmap","TECHNOLOGY"),
("saas-product-architecture","SaaS Product Architecture","TECHNOLOGY"),
("financial-performance-report","Financial Performance Report","FINANCE"),
("investment-analysis-forecast","Investment Analysis & Forecast","FINANCE"),
("startup-financial-model","Startup Financial Model","FINANCE"),
("brand-marketing-strategy","Brand Marketing Strategy","MARKETING"),
("campaign-performance-report","Campaign Performance Report","MARKETING"),
("creative-agency-capabilities","Creative Agency Capabilities","MARKETING")]
INK=RGBColor(23,23,23);PAPER=RGBColor(245,242,236);SAND=RGBColor(197,167,123);STONE=RGBColor(119,115,107);MIST=RGBColor(226,222,214)
LAYOUTS=["Contents and agenda","Executive summary","Section divider","Timeline","Process flow","Milestone roadmap","KPI dashboard","Comparison matrix","SWOT analysis","Market opportunity","Customer journey","Operating model","Team structure","Growth strategy","Financial overview","Risk matrix","Priorities and actions","Closing summary"]
def text(slide,x,y,w,h,value,size=16,color=INK,bold=False):
 box=slide.shapes.add_textbox(Inches(x),Inches(y),Inches(w),Inches(h));tf=box.text_frame;tf.clear();tf.word_wrap=True;tf.margin_left=Inches(.03);tf.margin_right=Inches(.03);tf.vertical_anchor=MSO_ANCHOR.MIDDLE
 p=tf.paragraphs[0];p.text=value;p.font.name="Aptos";p.font.size=Pt(size);p.font.bold=bold;p.font.color.rgb=color
def rect(slide,x,y,w,h,fill):
 s=slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE,Inches(x),Inches(y),Inches(w),Inches(h));s.fill.solid();s.fill.fore_color.rgb=fill;s.line.color.rgb=fill;return s
def create_slide(prs,title,category,n,variant):
 s=prs.slides.add_slide(prs.slide_layouts[6]);s.background.fill.solid();s.background.fill.fore_color.rgb=PAPER
 text(s,.55,.25,8,.25,"DECKLUMA  /  "+category,8,STONE,True);text(s,.55,.78,12,.72,title,25,INK,True);rect(s,.55,1.62,12.2,.018,MIST)
 if variant%4==0:
  for i,label in enumerate(["Discover","Define","Design","Deliver"]):
   x=.75+i*3.0;rect(s,x,2.5,2.25,1.15,SAND if i==1 else MIST);text(s,x+.12,2.78,2,.42,f"0{i+1}  {label}",13,INK,True)
   if i<3:text(s,x+2.35,2.8,.4,.3,"→",18,STONE,True)
 elif variant%4==1:
  for i,h in enumerate([1.2,2.1,1.6,2.45,1.9]):
   x=1+i*2.3;rect(s,x,4.85-h,1.05,h,SAND if i==3 else MIST);text(s,x,4.95,1,.3,f"0{i+1}",8,STONE,True)
 elif variant%4==2:
  for i,label in enumerate(["Opportunity","Approach","Outcome"]):
   x=.8+i*4.1;rect(s,x,2.35,3.5,2.3,MIST);text(s,x+.18,2.65,3.1,.4,label,15,INK,True);text(s,x+.18,3.25,3,1,"Add an insight, metric or supporting point here.",11,STONE)
 else:
  for i,label in enumerate(["Current state and context","Key finding and evidence","Recommended direction","Next action and owner"]):
   y=2.2+i*.75;rect(s,.85,y,.2,.2,SAND if i==0 else MIST);text(s,1.2,y-.05,10.5,.35,label,13,INK,i==0)
 text(s,.58,6.95,9,.2,"EDITABLE PRESENTATION SYSTEM  ·  16:9",7,STONE);text(s,11.7,6.92,1,.22,f"{n:02d} / 53",8,STONE)
def build(slug,name,category):
 prs=Presentation();prs.slide_width=Inches(13.333);prs.slide_height=Inches(7.5)
 titles=["Cover","Agenda","At a glance"]+LAYOUTS*3
 titles=(titles+LAYOUTS*3)[:53]
 for n,title in enumerate(titles,1):create_slide(prs,name if n==1 else ("Thank you" if n==53 else title),category,n,n%4)
 OUT.mkdir(parents=True,exist_ok=True);prs.save(OUT/(slug+".pptx"))
if __name__=="__main__":
 for item in PRODUCTS:build(*item)
 print(f"Generated {len(PRODUCTS)} editable decks under {OUT}")
