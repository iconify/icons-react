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
		"content": `<style>.ck38j0bps {
  fill: currentColor;
  d: path("M15 22v-3a3 3 0 1 0-6 0v3H3a1 1 0 0 1 0-2h1V7a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v13h1a1 1 0 0 1 0 2ZM8 7.5v1.125c.001 2.409 1.475 4.097 3.594 5.039a1 1 0 0 0 .812 0c2.119-.942 3.593-2.63 3.594-5.039V7.5c0-.759-.616-1.375-1.375-1.375c-.747 0-1.424-.413-1.974-.884a1 1 0 0 0-1.302 0c-.55.471-1.227.884-1.974.884C8.616 6.125 8 6.741 8 7.5M13 19v3h-2v-3a1 1 0 0 1 2 0");
}
</style><path class="ck38j0bps"/>`,
		"fallback": "coolicons:police-station-alt-fill-round",
	});
}

export default Component;
