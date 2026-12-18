import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wmwca98_w.css';
import '../../css/c/ckqe_zahf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wmwca98_w"/><circle class="ckqe_zahf"/></g>`,
		"fallback": "nodo:kangaroo",
	});
}

export default Component;
