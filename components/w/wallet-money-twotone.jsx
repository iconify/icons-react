import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/c/c3wn40b4x.css';
import '../../css/p/pceemv94y.css';
import '../../css/d/dxv0jpblc.css';
import '../../css/d/dc5vknbtb.css';
import '../../css/h/hx0ixkvnt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="c3wn40b4x"/><path class="pceemv94y"/><path class="dxv0jpblc"/></g><path class="dc5vknbtb"/><path class="hx0ixkvnt"/></g>`,
		"fallback": "fmicon:wallet-money-twotone",
	});
}

export default Component;
