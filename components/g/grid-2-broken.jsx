import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c9wiuybfl.css';
import '../../css/d/dxon-mtqm.css';
import '../../css/y/yirxaabex.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c9wiuybfl"/><path class="dxon-mtqm"/><path class="yirxaabex"/></g>`,
		"fallback": "fmicon:grid-2-broken",
	});
}

export default Component;
