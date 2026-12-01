import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.a5fhogbzn {
  fill: var(--svg-color--0095dd, #0095dd);
  d: path("M10.35 10.32c.33-.3 1-.07.94.42a91 91 0 0 1-.3 9.79a15 15 0 0 1-.48 2.77c-.17.55-1.15.34-1.04-.25c.82-4.04.7-8.2.72-12.3a.6.6 0 0 1 .16-.43");
}

.aei-584lv {
  fill: var(--svg-color--db0012, #db0012);
  d: path("M10.23 3.38a14.3 14.3 0 0 1 7.98-1.06a8.8 8.8 0 0 1 5.98 2.9a9.7 9.7 0 0 1 1.87 4.9a36 36 0 0 1-.17 8.06a23 23 0 0 1-1.8 7.47a8 8 0 0 1-3.13 3.65a4.6 4.6 0 0 1-4.66-.13c-.9-.54-1.44-1.49-2.26-2.14a4.7 4.7 0 0 0-2.8-1.32a.66.66 0 0 1-.2-.82c.28-.4.83-.24 1.23-.15a8.5 8.5 0 0 1 3.9 2.87a3.4 3.4 0 0 0 3.52 1.02a5.6 5.6 0 0 0 3.04-2.8a22 22 0 0 0 2.13-8.45a27 27 0 0 0-.15-8.45a6.7 6.7 0 0 0-2.63-4.13a11 11 0 0 0-6.42-1.5a9.7 9.7 0 0 0-6.64 2.23a8.4 8.4 0 0 0-2.32 7.76a5.6 5.6 0 0 0 1.87 3.46c.33.28.94.3 1.02.8a.56.56 0 0 1-.71.58a4.4 4.4 0 0 1-2.5-2.34a10 10 0 0 1-.28-7.96a8.4 8.4 0 0 1 4.13-4.45");
}

.oytxk_bvj {
  fill: var(--svg-color--ff8a12, #ff8a12);
  d: path("M23.77 12.41a.6.6 0 0 1 1.01.4c0 .44-.46.56-.77.76a4.7 4.7 0 0 0-2.17 1.93c-.53 1.8.79 3.53.43 5.34a1.6 1.6 0 0 1-1.25 1.2a9 9 0 0 1-2.82.03a.56.56 0 0 1-.02-1.05a14 14 0 0 0 2.62-.07c.54-.14.44-.8.4-1.22c-.27-1.53-.92-3.11-.39-4.66c.51-1.3 1.8-2 2.96-2.66");
}

.vrohtvqzk {
  fill: var(--svg-color--7658b1, #7658b1);
  d: path("M15.67 15.5c.65-.06 1.23.42 1.89.38a4 4 0 0 0 1.71-.5a.58.58 0 0 1 .32 1.02a3.9 3.9 0 0 1-3.9.14a.57.57 0 0 1-.02-1.04");
}
</style><path class="aei-584lv"/><path class="a5fhogbzn"/><path class="oytxk_bvj"/><path class="vrohtvqzk"/>`,
		"fallback": "vscode-icons:file-type-drools",
	});
}

export default Component;
