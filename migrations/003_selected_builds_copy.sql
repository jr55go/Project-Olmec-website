-- One-time copy update for databases that were already seeded.
-- Each statement changes a row only when it still holds the previous default text,
-- so owner edits that differ from that default are left alone.

update page_fields
set value = 'Selected work includes scientific agent swarms, consumer-credit policy engines, and digital twins of public institutions.',
    updated_at = now()
where field_key = 'home.hero.support'
  and value = 'Scientific agent swarms, consumer-credit policy engines, and digital twins of public institutions.';

update page_fields
set value = 'The work moves from investigation to construction. Public examples include multi-agent swarms, policy systems, and digital twins, built to be tested, revised, and held to a public standard, with more underway.',
    updated_at = now()
where field_key = 'home.lab.p2'
  and value = 'The work moves from investigation to construction: multi-agent swarms, policy systems, and digital twins built to be tested, revised, and held to a public standard.';

update page_fields
set value = 'A few of the systems we’ve built.',
    updated_at = now()
where field_key = 'home.builds.title'
  and value = 'Three programs in the laboratory.';

update page_fields
set value = 'Representative work from an ongoing program. These selected builds include the molecular origins of life, Buy Now, Pay Later policy, and digital twins of the United States Congress. More is underway.',
    updated_at = now()
where field_key = 'home.builds.copy'
  and value = 'Current work spans the molecular origins of life, Buy Now, Pay Later policy, and digital twins of the United States Congress.';

update page_fields
set value = 'Explore selected builds →',
    updated_at = now()
where field_key = 'home.builds.cta'
  and value = 'Explore All Builds →';

update page_fields
set value = 'Representative work from an ongoing program.',
    updated_at = now()
where field_key = 'builds.subheading'
  and value = 'Scientific swarms, policy systems, and digital twins.';

update page_fields
set value = 'A selection of recent builds from a broader body of research and construction. Each entry describes the method: what the system takes in, how the roles divide the work, and what remains unfinished. More is underway.',
    updated_at = now()
where field_key = 'builds.copy'
  and value = 'The public record of what Project Olmec is building. Each program is described at the level of method: what the system takes in, how the roles divide the work, and what remains unfinished.';

update page_fields
set value = 'We develop systems around a specific problem, a specific record, and a specific standard of review. Scientific agent swarms, policy engines, and institutional digital twins are among the forms that work takes.',
    updated_at = now()
where field_key = 'capabilities.copy'
  and value = 'From scientific agent swarms to policy engines and institutional digital twins, we develop systems designed around a specific problem, a specific record, and a specific standard of review.';

update page_fields
set value = 'We investigate difficult problems and engineer systems that can be examined. The public record shows selected work, including scientific swarms, policy engines, and digital twins, with more underway.',
    updated_at = now()
where field_key = 'about.copy'
  and value = 'We investigate difficult problems and engineer systems that can be examined: scientific swarms, policy engines, and digital twins.';

update builds
set document = jsonb_set(
      document,
      '{overview,0}',
      to_jsonb('Project Olmec’s digital twin platform covers institutional and domain twins. This flagship build constructs high-fidelity digital twins of every member of the U.S. Congress, across the House and the Senate.'::text),
      false
    ),
    updated_at = now()
where slug = 'congressional-digital-twins'
  and document->'overview'->>0 = 'Project Olmec’s digital twin platform covers institutional and domain twins. The active flagship build constructs high-fidelity digital twins of every member of the U.S. Congress, across the House and the Senate.';
