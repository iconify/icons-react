import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/n/n52mgrb1s.css';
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
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><g class="n52mgrb1s"><path class="dxon-mtqm"/><path class="o1yew01rj"/><path class="y370w_cuw"/></g></g>`,
		"fallback": "fmicon:grid-3-twotone",
	});
}

export default Component;
