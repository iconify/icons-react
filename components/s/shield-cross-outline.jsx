import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f7i3beb_b.css';
import '../../css/r/rri_qgbnb.css';
import '../../css/z/znimclqvh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="f7i3beb_b"/><path class="rri_qgbnb"/><path class="znimclqvh"/></g>`,
		"fallback": "fmicon:shield-cross-outline",
	});
}

export default Component;
