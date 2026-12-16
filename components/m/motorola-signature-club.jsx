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
		"content": `<style>.cpk0fnbgt {
  cx: 24px;
  cy: 24px;
  r: 21.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.jztir5k5f {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M45.245 20.699c-9.83 2.634-30.365 9.327-31.806 14.707c-1.097 4.094 8.808 2.066 10.424-3.963c1.04-3.88-4.924-8.196-4.11-14.187c.364-2.673 2.706-4.643 7.168-7.22");
}
</style><circle class="cpk0fnbgt"/><path class="jztir5k5f"/>`,
		"fallback": "arcticons:motorola-signature-club",
	});
}

export default Component;
