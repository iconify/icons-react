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
		"content": `<style>.tnb6nablr {
  fill: currentColor;
  d: path("m20.218 7.377l.001-.002c.189-.236.476-.374.779-.375H21a1 1 0 0 1 1 .993V8a6 6 0 0 1-3.752 5.563a1 1 0 0 1-.75-1.854a4 4 0 0 0 1.845-1.513a4.558 4.558 0 0 1-5.539-5.54a3.9 3.9 0 0 0-1.233 1.284a1 1 0 0 1-1.714-1.03a5.9 5.9 0 0 1 2.188-2.132A5.9 5.9 0 0 1 16 2a1 1 0 0 1 .625 1.781a2.555 2.555 0 0 0 1.026 4.489a2.56 2.56 0 0 0 2.567-.893M4.967 9.733A4.7 4.7 0 0 1 6.88 7.662a4.84 4.84 0 0 1 3.102-.568c2.138.322 3.657 1.935 3.959 4.057A3 3 0 0 1 13 17H5.667a3.668 3.668 0 0 1-.7-7.267m2.927 9.714l-1 2a1 1 0 1 1-1.788-.894l1-2a1 1 0 1 1 1.788.894m4 0l-1 2a1 1 0 1 1-1.788-.894l1-2a1 1 0 1 1 1.788.894");
}
</style><path class="tnb6nablr"/>`,
		"fallback": "coolicons:cloud-moon-rain-fill-sharp",
	});
}

export default Component;
