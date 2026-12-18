import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b6xd0vbdx.css';
import '../../css/q/q1nnc9a1d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b6xd0vbdx"/><line x1="3.25" x2="3.25" y1="6" y2="13.5"/><line x1="9" x2="9" y1="8" y2="4.5"/><line x1="6.5" x2="11.5" y1="4.5" y2="4.5"/><path class="q1nnc9a1d"/></g>`,
		"fallback": "nodo:faucet",
	});
}

export default Component;
