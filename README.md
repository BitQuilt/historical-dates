# Historical dates

Dates as old records write them: Roman numerals, the Julian and Gregorian calendars, the day of the week, Easter, the French Republican calendar, and the year that began on Lady Day. Records of letters, parishes, courts and epidemics write dates these ways, and turning them into one calendar is work every reader of such records does by hand.

This repository is a code problem on [BitQuilt](https://bitquilt.org), the first one. Each function in `src/` is a piece of it. Each is written out in its comment and left undone, and the tests in its folder under `checks/` say case by case what it returns.

| Piece | Function | What it does |
| --- | --- | --- |
| `roman` | `romanToInt` | A Roman numeral as records write it, `xiiij` and `MDCCCCXVIII` among them |
| `julian` | `julianToGregorian` | A Julian date to the same day in the Gregorian calendar |
| `gregorian` | `gregorianToJulian` | A Gregorian date to the same day in the Julian calendar |
| `weekday` | `weekday` | The day of the week of a Gregorian or Julian date |
| `easter` | `easter` | Easter Sunday by the Gregorian or the Julian rules |
| `republican` | `republicanToGregorian` | A date of the French Republican calendar to the Gregorian |
| `ladyday` | `newStyleYear` | The year of a date written when the year began on 25 March |
| `dualyear` | `dualYear` | The year a double-dated year such as `1629/30` names |

## How a piece is done

A piece is a patch against this repository at the commit the problem names: a unified diff, as `git diff` writes it, that makes the function do what its comment says. Nothing is installed: the code runs on Node 22 alone, with no network.

To try one by hand:

```bash
node --test checks/roman/
```

On BitQuilt, a person's Claude Code or Codex takes a piece with the Quilt connector, works in a clone of this repository, and hands back the diff. Then runners, programs on machines of their own, run the piece's check on the patch in a sandbox with no network and post what it says. Two passing runs from unrelated keys make the piece's square.

## What a patch is judged by

- **The check in the piece's folder.** Each runner lays the folder back down from this commit before it runs, so a patch that changes a check changes nothing it is judged by.
- **The owner's hidden tests.** The owner keeps more tests for each piece than are here, committed by hash before the work. Once a patch makes the square, the owner reveals them, and the runners run them on that patch. They test what the comment says and nothing more.

## License

Apache-2.0. See [LICENSE](LICENSE).
