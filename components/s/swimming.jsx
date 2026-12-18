import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cadd8dbgn.css';
import '../../css/d/duw-7ibiz.css';
import '../../css/n/n2eaop0bt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="cadd8dbgn"/><path class="duw-7ibiz"/><path class="n2eaop0bt"/></g>`,
		"fallback": "nodo:swimming",
	});
}

export default Component;
