
// Tried using DatePicker, but seems this is a way older version of mui.
// import { DatePicker } from "@mui/lab";
import { Box, Card, Divider, MenuItem, styled, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography } from "@mui/material";

const RaidCard = styled(Card)(({ theme }) => `
  background-color: ${theme.colors.primary.lighter};
  margin-bottom: ${theme.spacing(1)};

  &:hover {
    cursor: pointer;
  }
`);

const RaidCell = styled(TableCell)(() => `
  vertical-align: top;
`);

export function Raids() {
  return (
    <Box>
      <Box pt={4} px={4} display="flex" justifyContent="space-between">
        <Typography variant="h2">Find Raids</Typography>
      </Box>
      <Box component="form" my={2} px={4} sx={{ "& > *": { width: "25ch", flexGrow: 0 } }} display="flex" gap={2}>
        <TextField label="Raid Date" type="date" value="2025-01-01" />
        <TextField slot="" select label="Day Range" value={2} fullWidth>
          <MenuItem key="1" value={1}>1</MenuItem>
          <MenuItem key="2" value={2}>2</MenuItem>
          <MenuItem key="3" value={3}>3</MenuItem>
        </TextField>
      </Box>
      <Divider />
      <Box my={2} mx={4}>
        <Card variant="elevation">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Start Time</TableCell>
                <TableCell><Typography>01/01/2025</Typography></TableCell>
                <TableCell><Typography>01/02/2025</Typography></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <RaidCell>00:00</RaidCell>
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
                    <Box p={1}>
                      <Typography variant="h4">00:30 Start</Typography>
                      <Typography mt={1}>Leader: Leeroy</Typography>
                      <Typography>Price: 5,000K Gold</Typography>
                      <Typography>Slots Available: 3</Typography>
                      <Typography>Loot Funnel: Yes</Typography>
                    </Box>
                  </RaidCard>
                </RaidCell>
                <RaidCell>
                  <RaidCard variant="outlined">
                    <Box py={.5} px={1}>
                      <Typography variant="h4">00:45 Start</Typography>
                      <Typography mt={1}>Leader: Leeroy</Typography>
                      <Typography>Price: 5,000K Gold</Typography>
                      <Typography>Slots Available: 3</Typography>
                      <Typography>Loot Funnel: Yes</Typography>
                    </Box>
                  </RaidCard>
                </RaidCell>
              </TableRow>
              <TableRow>
                <RaidCell>01:00</RaidCell>
                <RaidCell>
                  <Typography variant="caption">None available</Typography>
                </RaidCell>
                <RaidCell>
                  <RaidCard variant="outlined">
                    <Box py={.5} px={1}>
                      <Typography variant="h4">01:00 Start</Typography>
                      <Typography mt={1}>Leader: Leeroy</Typography>
                      <Typography>Price: 5,000K Gold</Typography>
                      <Typography>Slots Available: 3</Typography>
                      <Typography>Loot Funnel: Yes</Typography>
                    </Box>
                  </RaidCard>
                </RaidCell>
              </TableRow>
              <TableRow>
                <RaidCell>02:00</RaidCell>
                <RaidCell>
                  <Typography variant="caption">None available</Typography>
                </RaidCell>
                <RaidCell>
                  <Typography variant="caption">None available</Typography>
                </RaidCell>
              </TableRow>
              <TableRow>
                <RaidCell>03:00</RaidCell>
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
                <RaidCell>
                  <RaidCard variant="outlined">
                    <Box py={.5} px={1}>
                      <Typography variant="h4">03:30 Start</Typography>
                      <Typography mt={1}>Leader: Leeroy</Typography>
                      <Typography>Price: 5,000K Gold</Typography>
                      <Typography>Slots Available: 3</Typography>
                      <Typography>Loot Funnel: Yes</Typography>
                    </Box>
                  </RaidCard>
                </RaidCell>
              </TableRow>
            </TableBody>
          </Table>
        </Card>
      </Box>
    </Box>
  )
}