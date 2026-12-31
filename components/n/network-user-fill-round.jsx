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
		"content": `<style>.v7lgnsmia {
  fill: currentColor;
  d: path("M9.236 3.832a3 3 0 1 1 5.527 2.338a3 3 0 0 1-5.527-2.338M16 13h-3v2h3a4.006 4.006 0 0 1 3.926 3.227a2 2 0 1 1-2.038.11A2.01 2.01 0 0 0 16 17h-3v1.267a2.001 2.001 0 1 1-2 0V17H8c-.848 0-1.606.538-1.888 1.337a2 2 0 1 1-2.038-.11A4.005 4.005 0 0 1 8 15h3v-2H8a1 1 0 0 1-1-1c0-1.078.822-1.857 1.724-2.309C9.725 9.191 10.889 9 12 9c1.478 0 3.445.39 4.449 1.576c.34.401.551.894.551 1.424a1 1 0 0 1-1 1");
}
</style><path class="v7lgnsmia"/>`,
		"fallback": "coolicons:network-user-fill-round",
	});
}

export default Component;
