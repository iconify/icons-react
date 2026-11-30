import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e1dc4kxno.css';
import '../../css/n/nb_catcjy.css';
import '../../css/m/mwgy38bvr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e1dc4kxno"/><path class="nb_catcjy"/><path class="mwgy38bvr"/><path class="e1dc4kxno"/></g>`,
		"fallback": "kineticons:bookmark-plus-duotone",
	});
}

export default Component;
