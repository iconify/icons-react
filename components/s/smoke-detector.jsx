import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yhv9asbwj.css';
import '../../css/k/kc87t3b7d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="2.75" x2="21.25" y1="3.5" y2="3.5"/><path class="yhv9asbwj"/><circle class="kc87t3b7d"/></g>`,
		"fallback": "nodo:smoke-detector",
	});
}

export default Component;
