import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dxon-mtqm.css';
import '../../css/y/yirxaabex.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dxon-mtqm"/><path class="yirxaabex"/><path class="fowo-6w1j"/></g>`,
		"fallback": "biskit:grid-square",
	});
}

export default Component;
