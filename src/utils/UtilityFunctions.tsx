import moment from 'moment';
export const bytesToMegabytes = (bytes: number): number => {
  return bytes / (1024 * 1024);
};

export const formatSalary = (salary: number): string => {
  if (salary >= 1000) {
    return (salary / 1000).toFixed(0) + 'k';
  } else {
    return salary.toString();
  }
};

export const formatAppliedDate = (appliedDate: string): string => {
  const today = new Date();
  const appliedDateTime = new Date(appliedDate);

  // Check if the date is today
  if (
    today.getDate() === appliedDateTime.getDate() &&
    today.getMonth() === appliedDateTime.getMonth() &&
    today.getFullYear() === appliedDateTime.getFullYear()
  ) {
    return 'Today';
  } else {
    // Format the date as "DD-Mon"
    const day = appliedDateTime.getDate();
    const monthNames = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    const month = monthNames[appliedDateTime.getMonth()];
    return `${day}-${month}`;
  }
};

export const formatAppliedDays = (apply_date: string): string => {
  const today = new Date();
  const appliedDateTime = new Date(apply_date);
  const timeNow = moment();
  const jobAppliedDate = moment(apply_date);
  const differenceDuration = moment.duration(timeNow.diff(jobAppliedDate));
  const differenceInDays = differenceDuration.asDays();

  if (
    today.getDate() === appliedDateTime.getDate() &&
    today.getMonth() === appliedDateTime.getMonth() &&
    today.getFullYear() === appliedDateTime.getFullYear()
  ) {
    return 'Applied today';
  } else {
    const roundedDifference = Math.floor(differenceInDays);

    if (roundedDifference < 1) {
      return 'Applied 1 day ago';
    } else {
      return `Applied ${roundedDifference} days ago`;
    }
  }
};
