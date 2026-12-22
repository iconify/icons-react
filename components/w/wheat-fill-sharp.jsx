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
		"content": `<style>.cvgee660j {
  fill: currentColor;
  d: path("M15.135 4.959A13.9 13.9 0 0 0 12 8.077a14 14 0 0 0-3.135-3.118a4.8 4.8 0 0 1 1.131-1.744a5.9 5.9 0 0 1 1.557-1.109a1 1 0 0 1 .894 0c1.195.597 2.223 1.582 2.688 2.853M5.08 9.072C5 8.385 5 7.691 5 7a1 1 0 0 1 1-1q.382 0 .763.003c1.672.897 3.342 2.569 4.237 4.24v1.539c-1.694-1.315-3.76-2.425-5.92-2.71m12.157-3.069Q17.619 6 18 6a1 1 0 0 1 1 1c0 .691 0 1.385-.08 2.072c-2.16.285-4.226 1.395-5.92 2.71v-1.539c.895-1.671 2.565-3.343 4.237-4.24m1.317 5.165A1 1 0 0 1 19 12c0 1.882-.42 3.833-1.793 5.207c-1.124 1.124-2.653 1.618-4.207 1.752V21a1 1 0 0 1-2 0v-2.041c-1.554-.134-3.083-.628-4.207-1.752C5.42 15.833 5 13.882 5 12c0-.335.167-.647.446-.832c2.051.464 4.073 1.841 5.554 3.253V16a1 1 0 0 0 2 0v-1.579c1.481-1.413 3.505-2.789 5.554-3.253");
}
</style><path class="cvgee660j"/>`,
		"fallback": "coolicons:wheat-fill-sharp",
	});
}

export default Component;
