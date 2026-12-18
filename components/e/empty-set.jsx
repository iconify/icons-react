import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/shvec_xgt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="shvec_xgt"/><line x1="17.5" x2="6.5" y1="3.75" y2="20.25"/></g>`,
		"fallback": "nodo:empty-set",
	});
}

export default Component;
