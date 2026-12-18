import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q99nn2bmi.css';
import '../../css/q/q0mcc6w0a.css';
import '../../css/k/kvfzc_b2x.css';
import '../../css/u/usz6wjboj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q99nn2bmi"/><path class="q0mcc6w0a"/><path class="kvfzc_b2x"/><path class="usz6wjboj"/></g>`,
		"fallback": "biskit:bonfire",
	});
}

export default Component;
