import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ez084bbmq {
  fill: currentColor;
  d: path("M12 5.501C16.4998 0.825831 22 4.27478 22 9.13772C21.9996 14.0002 17.9802 16.5918 15.0381 18.9112C13.9999 19.7295 12.9999 20.5 12 20.5L11.8125 20.4912C10.8749 20.4036 9.93521 19.6784 8.96191 18.9112C8.68496 18.6928 8.39823 18.4719 8.10645 18.2471C5.29836 16.0836 2 13.5418 2 9.13674C2.00028 4.274 7.50027 0.825948 12 5.501Z");
  opacity: var(--svg-opacity--0-5, 0.5);
}

.p9ss5q0mb {
  fill: currentColor;
  d: path("M14.3994 10.6494C14.8136 10.6494 15.1494 10.9862 15.1494 11.4004C15.1492 11.8144 14.8135 12.1504 14.3994 12.1504H9.59961C9.18556 12.1504 8.84987 11.8144 8.84961 11.4004C8.84961 10.9862 9.1854 10.6494 9.59961 10.6494H14.3994Z");
}
</style><path class="ez084bbmq"/><path class="p9ss5q0mb"/>`,
		"fallback": "solar:heart-minus-bold-duotone",
	});
}

export default Component;
