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
		"content": `<style>.l8cnqxftw {
  fill: currentColor;
  d: path("m6.341 1.097l-3.86.95c-.68.17-1.19.72-1.31 1.4l-.15.89c-.14.81.31 1.63 1.11 2.03c2.2 1.12 2.91 3.43 3.12 4.38c.06.28.24.51.49.64s.53.14.78.04l.14-.06s1.25-.43 1.25-2.03c0-.43-.07-.95-.14-1.35h.97c.52 0 1.01-.23 1.35-.63c.33-.4.47-.92.38-1.44l-.45-2.47c-.15-.82-.62-1.52-1.32-1.98c-.713-.466-1.553-.571-2.36-.37");
}
</style><path class="l8cnqxftw"/>`,
		"fallback": "fluent:thumb-dislike-12-filled",
	});
}

export default Component;
