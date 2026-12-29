from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase.pdfmetrics import stringWidth
from pathlib import Path
import pypdfium2 as pdf
from pypdf import PdfReader
dest='site/Karsci-Cespedes-CV.pdf'
c=canvas.Canvas(dest,pagesize=A4)
W,H=A4
c.setTitle('Karsci Vincze A. Cespedes | Data Analyst & Business Intelligence')
c.setAuthor('Karsci Vincze A. Cespedes')
green='#006947'; ink='#11362e'; gray='#304942'
def line(x,y,s,size=10,b=False,color=gray,right=False):
    f='Helvetica-Bold' if b else 'Helvetica'
    c.setFont(f,size); c.setFillColor(color)
    (c.drawRightString if right else c.drawString)(x,H-y,s)
def para(y,s):
    for t in simpleSplit(s,'Helvetica',10.5,W-88):
        line(44,y,t,10.5);y+=14
    return y
def section(y,s):
    line(44,y,s.upper(),11,True,green)
    c.setStrokeColor('#a5bfb6');c.line(44,H-y-6,W-44,H-y-6)
    return y+24
def job(y,name,date,org,detail):
    line(44,y,name,12,True,ink);line(W-44,y,date,10,False,gray,True)
    line(44,y+15,org,10,True,green)
    return para(y+31,detail)+12
c.setFillColor(green);c.rect(44,H-32,48,4,fill=1,stroke=0)
line(44,65,'Karsci Vincze A. Cespedes',27,True,ink)
line(44,87,'Data Analyst  /  Business Intelligence',14,True,green)
for x,t,url in [(44,'cespedes.vincze@gmail.com','mailto:cespedes.vincze@gmail.com'),(207,'linkedin.com/in/karsci-vincze-cespedes-454851251','https://www.linkedin.com/in/karsci-vincze-cespedes-454851251/')]:
    line(x,108,t);c.linkURL(url,(x,H-112,x+stringWidth(t,'Helvetica',10),H-97))
y=section(137,'Professional profile')
y=para(y,'I specialize in business intelligence and process improvement. At Greenergy, I build dashboards for marketing and finance and develop AppSheet tools for warehouse and procurement teams. Teaching data science shaped how I explain findings and train colleagues to use new tools.')
y=section(y+13,'Professional experience')
y=job(y,'Business Data Analyst','Aug 2025 - Present','Greenergy Development Corporation','Build reporting tools and improve workflows across departments. Monitor and maintain internal applications, resolve bugs and develop features requested by staff.')
for t in [
'Combined Meta post data with internal marketing records using AppSheet and Apps Script to show campaign performance, post engagement and staff contributions.',
'Built a Google Sheets workbook and Apps Script dashboards to calculate accounts payable, accounts receivable and cash flow.',
'Independently developed and deployed an AppSheet warehouse app to improve monitoring and structure approvals. Helped the procurement team simplify stock checks and material orders.',
'Built a Frappe learning platform with Google Workspace tutorials, module assessments and completion certificates.']:
    y=para(y-5,t)+12
y=job(y,'Data Science Instructor','Aug 2025 - May 2026','Part-time','Taught data science alongside my work as a business data analyst.')
y=job(y,'AI Annotation Specialist Intern','Mar 2025 - Jun 2025','Klatch Technologies','Reviewed and corrected image annotations and improved data validation workflows for agricultural AI.')
y=job(y,'Intern','Feb 2025 - May 2025','Department of Science and Technology','Improved database quality and developed Looker Studio dashboards for stakeholder reporting.')
y=section(y+3,'Education and honors')
line(44,y,'BS in Data Science, Cum Laude',12,True,ink);line(W-44,y,'Jul 2025',10,False,gray,True)
line(44,y+16,'University of Science and Technology of Southern Philippines',10,True,green)
y=para(y+34,'Best Capstone Project - AgriVision used graph neural networks to classify agricultural land in satellite imagery and compared SLIC and U-Net segmentation.')
y=section(y+13,'Technical skills')
y=para(y,'Analysis and reporting: SQL, Python, R, Tableau, Google Sheets, Data Studio (formerly Looker Studio)')
y=para(y+3,'Applications and tools: AppSheet, Google Apps Script, Frappe Framework, Meta developer tools, Git')
print(y,H)
c.save()
doc=pdf.PdfDocument(dest);doc[0].render(scale=1.2)
r=PdfReader(dest);assert len(r.pages)==1 and len(r.pages[0]['/Annots'])==2
assert '965 5599' not in r.pages[0].extract_text()

