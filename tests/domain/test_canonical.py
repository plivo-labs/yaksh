import pytest

from yaksh.domain.canonical import canonical, contains, count


@pytest.mark.parametrize(
    ("spoken", "written"),
    [
        ("five five five, oh one four two", "555 0142"),
        ("Tuesday, October sixth at two thirty p.m.", "tuesday october 6 at 2:30 pm"),
        ("October 6th at 2:30 PM", "october 6 at 2:30 pm"),
        ("March fourteenth, nineteen ninety.", "march 14 1990"),
        ("A new patient cleaning is eighty dollars.", "a new patient cleaning is 80 dollars"),
        ("It costs $95.", "it costs 95"),
        ("ninety-five dollars", "95 dollars"),
        ("twenty twenty-six", "2026"),
        ("two hundred and five", "205"),
        ("Oh, okay.", "oh okay"),
        ("one thousand two hundred fifty dollars", "1250 dollars"),
        ("two thousand five hundred", "2500"),
        ("$1,250 or 10,000", "1250 or 10000"),
        ("two hundred fifty five", "255"),
        ("₹1,50,000 or ₹१,५०,०००रुपये", "150000 or 150000 रुपये"),
        ("$1.50, USD50.25, $4,500.00", "1.50 usd 50.25 4500.00"),
        ("12.05.00 or 555.0142", "12 05 00 or 555 0142"),
        ("at 4p.m. or 8a.m", "at 4 pm or 8 am"),
        ("5.30 pm", "5:30 pm"),
        ("nine oh five, twelve oh five, nineteen oh five", "9:05 12:05 1905"),
        ("one second please", "1 second please"),
        ("मैंने booking कर दी, ५५५", "मैंने booking कर दी 555"),
    ],
)
def test_numbers_dates_and_times_read_the_same_however_they_were_written(
    spoken: str, written: str
) -> None:
    assert canonical(spoken) == written


def test_a_quote_is_found_in_its_turn_however_either_writes_the_numbers() -> None:
    assert contains("A new patient cleaning is eighty dollars.", "$80")
    assert contains("It's five five five, oh one four two.", "555 0142")
    assert contains("It is twenty five dollars.", "twenty")
    assert not contains("booking कर दो", "booking कर दी")
    assert not contains("नहाना है", "नहीं")


@pytest.mark.parametrize(
    ("text", "part"),
    [
        ("The rate is 15 percent.", "1.5 percent"),
        ("The rate is 1.5 percent.", "15 percent"),
        ("The rate is 1.5 percent.", "5 percent"),
        ("It costs $150.", "$50"),
        ("Yes,1,250 people.", "250 people"),
        ("It costs $50.25.", "It costs $50."),
        ("Your balance is USD50.25.", "$50"),
        ("The fare is ₹1,50,000.", "₹50,000"),
        ("Pay $50.00 3 times.", "$503"),
        ("It's five five five oh one four two.", "0142"),
    ],
)
def test_a_part_of_a_number_is_not_that_number(text: str, part: str) -> None:
    assert not contains(text, part)
    assert count(text, part) == 0


def test_a_whole_number_is_found_next_to_other_numbers_and_marks() -> None:
    assert contains("150 to 50 to 50", "50 to 50")
    assert contains("It's five five five, oh one four two.", "0142")
    assert contains("It costs $4,500.00.", "$4,500")
    assert count("Options are 100,200,30,400.", "30") == 1
    assert count("[1.25,100.50]", "1.25") == 1
    assert count("Due 12.05.2026.", "2026") == 1
    assert contains("Your balance is USD50.25.", "$50.25")
    assert contains("2026-12-31T10:20:30", "2026-12-31T10")


@pytest.mark.parametrize("part", ["", " ", "$"])
def test_a_part_with_no_word_or_number_is_in_no_text(part: str) -> None:
    assert not contains("It costs $ 95.", part)


def test_a_phrase_is_counted_as_whole_words_in_the_form_that_finds_it_more_often() -> None:
    readback = "Your card number ends in four two four two. Card number confirmed."

    assert count(readback, "card number") == 2
    assert count(readback, "4242") == 1
    assert count("Feel free to bring coffee. There is a fee.", "fee") == 1
    assert count("the fee is fifty five dollars", "$50") == 0
    assert count("it costs five hundred, or one hundred fifty", "$50") == 0
    assert count("The fee is fifty. Five dollars.", "$50") == 1
    assert count("The fee is fifty. Five dollars.", "505") == 0
    assert count("Okay, so your total is fifty dollars.", "okay so your total") == 1
    assert count("at twelve thirty", "2:30") == 0
    assert count("आपकी बुकिंग हो गई है", "बुक") == 0
    assert count("आपका नाम क्या है", "नाम") == 1
