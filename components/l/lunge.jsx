import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xmm16nblf.css';
import '../../css/j/jm70z-2xc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="xmm16nblf"/><path class="jm70z-2xc"/></g>`,
		"fallback": "nodo:lunge",
	});
}

export default Component;
