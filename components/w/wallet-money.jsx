import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fw4cm6bej.css';
import '../../css/k/k4bvdn06c.css';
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
		"content": `<g class="hntgybcog"><path class="fw4cm6bej"/><path class="k4bvdn06c"/><path class="dxv0jpblc"/><path class="dc5vknbtb"/><path class="hx0ixkvnt"/></g>`,
		"fallback": "fmicon:wallet-money",
	});
}

export default Component;
