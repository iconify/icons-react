import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dxon-mtqm.css';
import '../../css/o/o1yew01rj.css';
import '../../css/y/y370w_cuw.css';
import '../../css/c/c9wiuybfl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dxon-mtqm"/><path class="o1yew01rj"/><path class="y370w_cuw"/><path class="c9wiuybfl"/></g>`,
		"fallback": "fmicon:grid-3-broken",
	});
}

export default Component;
