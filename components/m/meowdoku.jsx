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
		"content": `<style>.embez0bsl {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M20.195 34.61c2.545 1.89 5.039.933 5.291-2.52m5.694.706c-1.688 2.898-4.814 2.21-5.694-.554M15.987 24c3.317-1.02 4.649 2.434 4.573 4.248s-5.879 4.651-7.805 1.121c-1.21-2.216 1.682-4.893 3.232-5.369m11.754 1.073c0 2.25 1.058 3.477 3.44 3.459c2.38-.02 4.642-1.342 4.598-3.307s-2.116-4.007-4.019-3.931s-4.019 1.474-4.019 3.78");
}

.fkyy0qb_u {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.555 16.255c4.687-1.764 7.641-1.563 7.641-1.563c2.527-4.219 4.345-6.763 5.6-8.295c1.103-1.346 3.245-1.076 3.934.522c2.294 5.33 3.266 13.468 3.266 13.468c7.912 4.334 6.3 20.913-12.094 21.971S4.888 36.563 7.357 25.98c-2.176-6.295-2.006-11.729-1.628-14.734c.184-1.464 1.697-2.401 3.063-1.844c4.526 1.848 8.763 6.853 8.763 6.853");
}

.l4xjykelm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M11.64 40.604c-2.822-2.53-1.562-7.77 4.233-8.224c5.796-.453 7.534-3.603 6.085-6.967s-1.65-6.336.82-6.336s4.03 1.32 3.628 4.389s1.562 8.068 6.299 6.374s8.41-.617 7.203 6.228M17.536 19.329c-2.116.1-4.485 2.166-4.485 2.166m14.564-4.031c2.369-.403 5.09 1.058 5.09 1.058m-3.88-3.628c.632-2.144 2.515-5.023 3.596-6.57a.762.762 0 0 1 1.346.184c1.146 3.245 2.012 9.45 2.012 9.45c-2.42-2.46-6.955-3.064-6.955-3.064m-15.117 2.5c-3.024 1.43-4.939 5.462-4.939 5.462c-1.25-3.442-1.271-7.823-1.187-9.975c.027-.691.786-1.13 1.379-.773c2.479 1.496 4.746 5.286 4.746 5.286");
}

.og9_zbc8y {
  cx: 30.752px;
  cy: 25.413px;
  r: 1.413px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.pkxm40bri {
  cx: 17.398px;
  cy: 27.454px;
  r: 1.398px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.vob5ydboa {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M25.108 29.42c-1.083-.025-2.268 1.033-2.268 1.033c1.235.176 2.646 1.638 2.646 1.638a13.4 13.4 0 0 1 1.688-2.117c-1.008-.529-2.066-.554-2.066-.554");
}
</style><path class="fkyy0qb_u"/><path class="l4xjykelm"/><circle class="pkxm40bri"/><circle class="og9_zbc8y"/><path class="vob5ydboa"/><path class="embez0bsl"/>`,
		"fallback": "arcticons:meowdoku",
	});
}

export default Component;
