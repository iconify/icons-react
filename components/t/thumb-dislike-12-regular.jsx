import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":12,"height":12};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.lr-pc6jjx {
  fill: currentColor;
  d: path("m6.341 1.097l-3.86.95c-.68.17-1.19.72-1.31 1.4l-.15.89c-.14.81.31 1.63 1.11 2.03c2.2 1.12 2.91 3.43 3.12 4.38c.06.28.24.51.49.64s.53.14.78.04l.14-.06s1.25-.43 1.25-2.03c0-.43-.07-.95-.14-1.35h.97c.52 0 1.01-.23 1.35-.63c.33-.4.47-.92.38-1.44l-.45-2.47c-.15-.82-.62-1.52-1.32-1.98c-.713-.466-1.553-.571-2.36-.37m-.2 9.42c-.14-1.05-.96-3.71-3.55-5.03c-.4-.21-.64-.61-.58-.97l.15-.89a.75.75 0 0 1 .56-.6l3.86-.95c.54-.13 1.1-.04 1.56.26c.47.3.78.77.88 1.32l.45 2.47c.04.22-.02.44-.16.62c-.14.17-.35.27-.58.27h-1.58a.508.508 0 0 0-.49.61c0 .01.23 1.06.23 1.74c0 .84-.54 1.07-.6 1.09l-.16.07z");
}
</style><path class="lr-pc6jjx"/>`,
		"fallback": "fluent:thumb-dislike-12-regular",
	});
}

export default Component;
