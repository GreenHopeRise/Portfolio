const IMG = {
 "Healthcare website": "/img/healthcare-website.jpg",
 "Dental clinic website": "/img/dental-clinic-website.jpg",
 "Auto repair website": "/img/auto-repair-website.jpg",
 "Home services website": "/img/home-services-website.jpg",
 "Architecture studio website": "/img/architecture-studio-website.jpg",
 "Coffee roaster website": "/img/coffee-roaster-website.jpg",
 "Gym website": "/img/gym-website.jpg",
 "Salon website": "/img/salon-website.jpg"
}
const mk=(title,category,desc,color,head)=>({title,category,desc,color,head,pub:true,problem:"The business needs clearer service information, stronger calls to action and a better mobile experience.",changed:"Homepage organised around the services visitors care about.\nServices made easy to scan.\nClear contact and booking buttons.\nLayout optimised for phones.",outcome:"A clearer path from discovering the business to taking action.",tech:"Next.js, responsive design"});
export const DEFAULTS = [mk("Healthcare website","Concept · Healthcare","Focused on trust, services and appointment visibility.","#0d8a7b","Care you can count on"),mk("Dental clinic website","Concept · Dental","Makes services and appointments easy to find.","#2f5bff","A healthier smile starts here"),mk("Auto repair website","Concept · Automotive","Built to earn trust and bring in local drivers.","#d9480f","Honest repairs, done right"),mk("Home services website","Concept · Home services","Helps homeowners ask for a quote quickly.","#6b3fd4","Your roof, handled"),mk("Architecture studio website","Concept · Architecture","A calm, image-led site that lets the work speak.","#444444","Creating spaces that breathe"),mk("Coffee roaster website","Concept · Coffee","Shows the products and makes subscribing simple.","#12804a","Coffee roaster website"),mk("Gym website","Concept · Fitness","Helps people find classes and join.","#12804a","Gym website"),mk("Salon website","Concept · Salon","Makes services and booking easy to find.","#12804a","Salon website")]
export const imageOf = p => p.image || IMG[p.title]
