import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t05sbbcaz.css';
import '../../css/q/qnfar1gso.css';
import '../../css/h/hirvhvbwx.css';
import '../../css/y/yopefrbsy.css';
import '../../css/n/n-h57mbmf.css';
import '../../css/r/rytnqh4-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t05sbbcaz"/><path class="qnfar1gso"/><path class="hirvhvbwx"/><path class="yopefrbsy"/><path class="n-h57mbmf"/><path class="rytnqh4-o"/></g>`,
		"fallback": "biskit:global-ai",
	});
}

export default Component;
