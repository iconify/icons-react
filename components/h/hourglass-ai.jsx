import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vz5q2ewxm.css';
import '../../css/t/t-bk_fwma.css';
import '../../css/y/ywvvmfb8x.css';
import '../../css/l/l5skbk4au.css';
import '../../css/r/rytnqh4-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vz5q2ewxm"/><path class="t-bk_fwma"/><path class="ywvvmfb8x"/><path class="l5skbk4au"/><path class="rytnqh4-o"/></g>`,
		"fallback": "biskit:hourglass-ai",
	});
}

export default Component;
