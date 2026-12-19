import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/d/dxon-mtqm.css';
import '../../css/o/o1yew01rj.css';
import '../../css/y/y370w_cuw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="dxon-mtqm"/><path class="o1yew01rj"/><path class="y370w_cuw"/></g>`,
		"fallback": "fmicon:grid-3",
	});
}

export default Component;
