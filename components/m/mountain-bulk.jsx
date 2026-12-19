import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c5v_bh4-z.css';
import '../../css/c/c82pkg_8m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c5v_bh4-z"/><path class="c82pkg_8m"/></g>`,
		"fallback": "fmicon:mountain-bulk",
	});
}

export default Component;
