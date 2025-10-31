
// Tried using DatePicker, but seems this is a way older version of mui.
// import { DatePicker } from "@mui/lab";
import { Box, Button, ButtonGroup, Card, Checkbox, Divider, MenuItem, styled, Switch, Table, TableBody, TableCell, TableHead, TableRow, TextField, ToggleButton, Typography } from "@mui/material";

const RaidCard = styled(Card)(({ theme }) => `
  background-color: ${theme.colors.primary.lighter};
  margin-bottom: ${theme.spacing(1)};
  min-width: ${theme.spacing(20)};
  width: 24%;

  &:hover {
    cursor: pointer;
  }
`);

const RaidTimeCell = styled(TableCell)(({ theme }) => `
  vertical-align: top;
  padding: ${theme.spacing(1)} ${theme.spacing(2)};

  &.none {
    vertical-align: middle;
    color: ${theme.colors.secondary.dark};
    text-decoration: strikethrough;
  }
`);

const RaidCell = styled(TableCell)(({ theme }) => `
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing(1)};
`);

export function Raids() {
  return (
    <Box>
      <Box pt={4} px={4} display="flex" justifyContent="space-between">
        <Typography variant="h2">Find Raids</Typography>
        <ButtonGroup>
          <Button variant="contained">Upcoming</Button>
          <Button>Date Range</Button>
          <Button>Calendar</Button>
        </ButtonGroup>
      </Box>
      <Box component="form" my={2} px={4} sx={{ "& > *": { flexGrow: 0, flexShrink: 0 } }} display="flex" gap={2} justifyContent="space-between">
        <TextField sx={{ "&": { width: "15ch" } }} slot="" select label="Upcoming Hours" value={6}>
          <MenuItem key="1" value={1}>1</MenuItem>
          <MenuItem key="3" value={3}>3</MenuItem>
          <MenuItem key="3" value={6}>6</MenuItem>
          <MenuItem key="3" value={12}>12</MenuItem>
        </TextField>
        <Box display="flex" flexDirection="column" alignItems="center" gap={.25}>
          <Typography>Hide Empty Hours</Typography>
          <Switch />
        </Box>
      </Box>
      <Divider />
      <Box my={2} mx={4}>
        <Card variant="elevation">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Start Time</TableCell>
                <TableCell>Upcoming Raids</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <RaidTimeCell>00:00</RaidTimeCell>
                <RaidCell>
                  <RaidCard variant="outlined">
                    <Box py={.5} px={1}>
                      <Typography variant="h4">00:30 Start</Typography>
                      <Typography mt={1}>Leader: Leeroy</Typography>
                      <Typography>Price: 5,000K Gold</Typography>
                      <Typography>Slots Available: 3</Typography>
                      <Typography>Loot Funnel: Yes</Typography>
                    </Box>
                  </RaidCard>
                  <RaidCard variant="outlined">
                    <Box py={.5} px={1}>
                      <Typography variant="h4">00:30 Start</Typography>
                      <Typography mt={1}>Leader: Leeroy</Typography>
                      <Typography>Price: 5,000K Gold</Typography>
                      <Typography>Slots Available: 3</Typography>
                      <Typography>Loot Funnel: Yes</Typography>
                    </Box>
                  </RaidCard>
                </RaidCell>
              </TableRow>
              <TableRow>
                <RaidTimeCell className="none"><del>01:00<br />02:00</del></RaidTimeCell>
                <RaidTimeCell className="none">
                  <Typography variant="caption">None available</Typography>
                </RaidTimeCell>
              </TableRow>
              <TableRow>
                <RaidTimeCell>03:00</RaidTimeCell>
                <RaidCell>
                  <RaidCard variant="outlined">
                    <Box py={.5} px={1}>
                      <Typography variant="h4">03:00 Start</Typography>
                      <Typography mt={1}>Leader: Leeroy</Typography>
                      <Typography>Price: 5,000K Gold</Typography>
                      <Typography>Slots Available: 3</Typography>
                      <Typography>Loot Funnel: Yes</Typography>
                    </Box>
                  </RaidCard>
                </RaidCell>
              </TableRow>
              <TableRow>
                <RaidTimeCell className="none"><del>04:00<br />05:00</del></RaidTimeCell>
                <RaidTimeCell className="none">
                  <Typography variant="caption">None available</Typography>
                </RaidTimeCell>
              </TableRow>
            </TableBody>
          </Table>
        </Card>
      </Box>
    </Box>
  )
}