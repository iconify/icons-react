import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v86rl7j5i.css';
import '../../css/f/ft9x4jz6h.css';
import '../../css/r/rloytzbzw.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGYDsQibSQ" clipPathUnits="userSpaceOnUse"><path class="v86rl7j5i"/></clipPath></defs><path transform="translate(-.664 -.664)scale(1.083)" class="ft9x4jz6h"/><g clip-path="url(#SVGYDsQibSQ)" transform="translate(-.664 -.664)scale(1.083)"><path class="rloytzbzw"/></g></g>`,
		"fallback": "kubai-duotone:magnet",
	});
}

export default Component;
