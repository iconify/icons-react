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
		"content": `<style>.rj77l_piz {
  fill: currentColor;
  d: path("M12.01 22H12l.005-.001zm-.4-19.89c.24-.15.54-.15.78 0c4.28 2.62 7.89 2.99 7.93 2.99c.38.04.68.36.68.75V12c0 7.24-8.42 9.86-8.78 9.97a.8.8 0 0 1-.43 0C11.43 21.86 3 19.24 3 12V5.85c0-.39.29-.71.68-.75c.04 0 3.65-.38 7.93-2.99M9.278 8.218a.75.75 0 0 0-1.058 1.06l2.72 2.72l-2.72 2.723l-.074.084a.75.75 0 0 0 .074.974l.083.074a.75.75 0 0 0 .975-.074L12 13.06l2.723 2.721a.749.749 0 0 0 1.058-1.058L13.06 12l2.721-2.72l.074-.085a.75.75 0 0 0-.074-.975l-.083-.073a.75.75 0 0 0-.975.073L12 10.941z");
}
</style><path class="rj77l_piz"/>`,
		"fallback": "fluent:shield-dismiss-24-filled",
	});
}

export default Component;
