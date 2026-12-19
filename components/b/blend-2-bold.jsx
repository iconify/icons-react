import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a84zs7rmm.css';
import '../../css/o/o0or5b2gz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a84zs7rmm"/><path class="o0or5b2gz"/></g>`,
		"fallback": "fmicon:blend-2-bold",
	});
}

export default Component;
