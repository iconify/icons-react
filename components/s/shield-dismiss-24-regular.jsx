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
		"content": `<style>.z-_y09nmw {
  fill: currentColor;
  d: path("M12.01 22H12l.005-.001zm-.4-19.89c.24-.15.54-.15.78 0c4.28 2.62 7.89 2.99 7.93 2.99c.38.04.68.36.68.75V12c0 7.24-8.42 9.86-8.78 9.97a.8.8 0 0 1-.43 0C11.43 21.86 3 19.24 3 12V5.85c0-.39.29-.71.68-.75c.04 0 3.65-.38 7.93-2.99m.4 1.52C8.66 5.6 5.77 6.28 4.51 6.5V12c0 5.53 6.25 8.02 7.5 8.46c1.25-.44 7.5-2.93 7.5-8.46V6.5c-1.27-.22-4.15-.91-7.5-2.87M8.22 8.219a.75.75 0 0 1 1.058 0L12 10.94l2.723-2.721a.75.75 0 0 1 .975-.073l.083.073a.75.75 0 0 1 .074.975l-.074.084L13.06 12l2.721 2.723a.749.749 0 0 1-1.058 1.058L12 13.06l-2.72 2.721a.75.75 0 0 1-.976.074l-.083-.074a.75.75 0 0 1-.074-.974l.074-.084L10.941 12l-2.72-2.72a.75.75 0 0 1 0-1.06");
}
</style><path class="z-_y09nmw"/>`,
		"fallback": "fluent:shield-dismiss-24-regular",
	});
}

export default Component;
