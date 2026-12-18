import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fz32xyb3a.css';
import '../../css/s/s1_f7dtji.css';
import '../../css/t/t650ie00d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fz32xyb3a"/><line x1="3" x2="17" y1="14" y2="14"/><path class="s1_f7dtji"/><path class="t650ie00d"/></g>`,
		"fallback": "nodo:world-travel",
	});
}

export default Component;
