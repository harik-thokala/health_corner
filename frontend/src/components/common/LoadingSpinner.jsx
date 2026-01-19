import { CircularProgress, Box } from '@mui/material'

const LoadingSpinner = ({ fullScreen = false }) => {
  if (fullScreen) {
    return (
      <Box className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-75 z-50">
        <CircularProgress />
      </Box>
    )
  }

  return (
    <Box className="flex items-center justify-center p-8">
      <CircularProgress />
    </Box>
  )
}

export default LoadingSpinner