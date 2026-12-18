import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ccl-6x_0t.css';
import '../../css/q/qy2wjvotv.css';
import '../../css/e/ec23o83kv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ccl-6x_0t"/><path class="qy2wjvotv"/><circle class="ec23o83kv"/></g>`,
		"fallback": "nodo:arrow-step-over",
	});
}

export default Component;
