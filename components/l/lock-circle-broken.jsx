import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d159q5bai.css';
import '../../css/d/dgs0-b2wx.css';
import '../../css/d/dhwtfiv-w.css';
import '../../css/d/d-r9l4d2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d159q5bai"/><path class="dgs0-b2wx"/><path class="dhwtfiv-w"/><path class="d-r9l4d2j"/></g>`,
		"fallback": "fmicon:lock-circle-broken",
	});
}

export default Component;
