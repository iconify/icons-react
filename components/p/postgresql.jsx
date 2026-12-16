import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.goby6rd9e {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M21.758 28.025c-.107-.7.23-1.533.592-2.507c.544-1.463 1.797-2.925.794-7.564c-.747-3.457-5.762-.72-5.765-.251s.227 2.376-.084 4.597c-.405 2.898 1.844 5.349 4.434 5.098m12.823-11.2c.068 1.256-.27 2.111-.313 3.448c-.063 1.943.927 4.167-.564 6.394");
}

.iclhi1b2g {
  cx: 21.308px;
  cy: 17.855px;
  r: 0.75px;
  fill: currentColor;
}

.ijur_qw0d {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m33.931 30.138l.35.031c1.062.048 2.451-.17 3.266-.55c1.756-.814 2.797-2.174 1.066-1.817c-3.95.815-4.22-.522-4.22-.522c4.17-6.188 5.912-14.042 4.408-15.964c-4.104-5.244-11.208-2.764-11.326-2.7l-.038.007a14 14 0 0 0-2.635-.274c-1.787-.03-3.143.468-4.171 1.248c0 0-12.673-5.22-12.083 6.566c.125 2.508 3.594 18.973 7.731 14c1.512-1.818 2.973-3.356 2.973-3.356a3.84 3.84 0 0 0 2.505.64l.071-.06c-.022.225-.012.446.028.708c-1.065 1.19-.752 1.4-2.883 1.838c-2.156.445-.89 1.236-.062 1.442c1.002.251 3.321.606 4.888-1.588l-.062.25");
}

.lfr6rhvwo {
  cx: 32.336px;
  cy: 17.529px;
  r: 0.75px;
  fill: currentColor;
}

.r-r27681j {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M34.364 27.231s.272 1.338 4.222.523c1.73-.358.689 1.003-1.066 1.818c-1.44.668-4.67.84-4.723-.084c-.135-2.383 1.7-1.66 1.567-2.256c-.12-.538-.94-1.066-1.483-2.382c-.474-1.15-6.5-9.96 1.671-8.651c.3-.062-2.13-7.773-9.779-7.899c-7.646-.125-7.395 9.403-7.395 9.403m4.45 10.343c-1.066 1.191-.752 1.4-2.883 1.839c-2.156.444-.889 1.235-.062 1.442c1.002.25 3.321.606 4.888-1.588c.477-.668-.003-1.734-.658-2.006c-.317-.131-.74-.296-1.284.313");
}

.wtrap68nd {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M23.968 29c-.108 3.888.028 7.803.408 8.754c.38.952 1.195 2.802 3.996 2.202c2.34-.502 3.192-1.472 3.561-3.615c.273-1.577.797-5.956.864-6.853M20.611 9.51S7.931 4.327 8.52 16.114c.126 2.508 3.595 18.974 7.732 14c1.512-1.819 2.879-3.245 2.879-3.245M27.46 8.565c-.439.137 7.055-2.74 11.313 2.702c1.505 1.922-.239 9.776-4.408 15.964");
}
</style><path class="ijur_qw0d"/><path class="wtrap68nd"/><path class="r-r27681j"/><path class="goby6rd9e"/><circle class="iclhi1b2g"/><circle class="lfr6rhvwo"/>`,
		"fallback": "arcticons:postgresql",
	});
}

export default Component;
