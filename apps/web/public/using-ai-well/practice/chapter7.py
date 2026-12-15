"""Reproduce the numbers in Chapter 7 of "Using AI Well". Python 3, standard library only."""


def pair_up(first, second):
    """Pair two lists in position order, as the checks in Chapter 7 do."""
    return list(zip(first, second))


# 1. The expense check in Figure 7.4. The claim lists Taxi, Hotel; the approval sheet lists Hotel, Taxi.
print("1. Expense check (claim: Taxi, Hotel)")
for taxi, hotel in [(50, 50), (25, 180)]:
    claim = [taxi, hotel]
    for label, approval in [("approval sheet Hotel, Taxi (the bug)", [hotel, taxi]),
                            ("approval sheet Taxi, Hotel (fixed)", [taxi, hotel])]:
        pairs = pair_up(claim, approval)
        result = "PASS" if all(a == b for a, b in pairs) else "FAIL"
        print(f"   Taxi S${taxi}, Hotel S${hotel}; {label}: pairs {pairs} -> {result}")

# 2. The gradient pairs in Try it 2 (W = weight gradient, B = bias gradient).
numerical = ["W", "B"]          # numerical gradients, in [weight, bias] order
d_weight, d_bias = "W", "B"
print("2. Gradient check")
print("   before the fix:", pair_up(numerical, [d_bias, d_weight]))
print("   after the fix: ", pair_up(numerical, [d_weight, d_bias]))

# 3. The hotel in the worked example: S$640 for the room, S$20 a night for the third adult, four nights.
room, third_adult_per_night, nights, budget = 640, 20, 4, 700
total = room + nights * third_adult_per_night
print("3. Hotel for three adults")
print(f"   S${room} + ({nights} x S${third_adult_per_night}) = S${total}; budget S${budget}; over by S${total - budget}")