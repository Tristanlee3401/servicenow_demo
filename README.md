# A data-driven ServiceNow page - Sidebar

A small scoped app on a free ServiceNow Personal Developer Instance (<developer.servicenow.com>).

## The problem

In customer demos, we show a narrow sidebar on the left of the screen so the
customer can follow along: 
- customer’s logo, 
- demo persona (photo, name, role) 
- and steps in the demo flow 

Today each sidebar is a hand-made PowerPoint slide, which is slow to update. We want it as a data-driven ServiceNow page that we open beside the demo in Chrome split view.

## What is built

1. One table (Demo Sidebar) with these fields:
- Customer name and customer logo (image)
- Layout: Persona card or Scenario flow
- Persona name, role and photo (image)
- Scenario title and subtitle 
    ```
    (e.g. “Scenario 1” / “Sourcing -> Service Ticket -> PO & GRS”)
    ```

- Flow steps: multi-line text, one step per line
    ```
    Step name | Actor | Role note | Icon
     Example: Submit PR | Shirley | Requester | document
    ```
- Active (true/false)

 2. A sidebar page (Service Portal or UI Builder, your choice) that loads a record
    from the URL (e.g. ?demo=) and shows one of two layouts:

### Persona card: 
- logo, 
- **round** persona photo, 
- name, 
- role 

### Scenario flow: 
- logo, 
- title,
- subtitle, then numbered steps. 

Each step has an icon, step name, actor and role note, joined by a vertical line.

## Included
- Consultants create and edit a demo from the standard form, with no code
- Clean at 280-480px wide, with no platform header or navigation
- A “Copy sidebar link” *or* “Open sidebar” button on the form
- Bad or incomplete step lines do not break the page
- Scoped app, with roles and ACLs
- Two sample demos using made-up data (no real customers): one persona card, one 8-step scenario flow

## What to send by Friday 18 December
 1. Your app as an update set (XML), or a link to its repository
 2. Your PDI URL with an admin login and a viewer login 
 3. A short README (1–2 pages): 
 - setup steps, 
 - your design, why you chose Portal or UI Builder, known gaps, what you would do next
 4. A 2–3 minute screen recording: create a new demo from scratch and open it in Chrome split view
