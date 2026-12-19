import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jz72b0bjg.css';
import '../../css/w/w696b0z5c.css';
import '../../css/n/nnvtegbou.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jz72b0bjg"/><path class="w696b0z5c"/><path class="nnvtegbou"/></g>`,
		"fallback": "fmicon:volume-low-broken",
	});
}

export default Component;
