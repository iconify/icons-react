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
		"content": `<style>.m5pkq8kit {
  fill: currentColor;
  d: path("M20.618 7H3.382l1.724-3.447A1 1 0 0 1 6 3h12c.379 0 .725.214.894.553ZM3 9h18v2.53a1 1 0 0 1-1.5.866A2.95 2.95 0 0 0 18.169 12a2.96 2.96 0 0 0-1.368.245a3 3 0 0 0-1.111.834c-.302.36-.513.786-.618 1.244a1 1 0 0 1-.749.749a2.96 2.96 0 0 0-1.244.618a3 3 0 0 0-.683 3.81a.998.998 0 0 1-.866 1.5H4a1 1 0 0 1-1-1Zm16 6v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0");
}
</style><path class="m5pkq8kit"/>`,
		"fallback": "coolicons:package-plus-corner-fill-sharp",
	});
}

export default Component;
