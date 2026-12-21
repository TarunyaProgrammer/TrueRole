from truerole.engine.schema import EventDetails, Opportunity, OpportunityType


def test_unknown_values_stay_none() -> None:
    opp = Opportunity(
        type=OpportunityType.INTERNSHIP,
        title="Backend Intern",
        organization="Acme",
        apply_url="https://example.com/jobs/1",
        source_key="greenhouse",
        external_id="1",
    )
    assert opp.compensation is None
    assert opp.grad_years is None


def test_hackathon_keeps_registration_separate_from_event_dates() -> None:
    opp = Opportunity(
        type=OpportunityType.HACKATHON,
        title="Build Week",
        organization="Org",
        apply_url="https://example.com/h/1",
        source_key="devpost",
        external_id="h1",
        event=EventDetails(
            registration_deadline="2027-01-05T00:00:00Z", starts_at="2027-01-10T00:00:00Z"
        ),
    )
    assert opp.event.registration_deadline != opp.event.starts_at
