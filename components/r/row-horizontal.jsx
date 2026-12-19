import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dfdznmv6n.css';
import '../../css/q/qei7dx2va.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dfdznmv6n"/><path class="qei7dx2va"/></g>`,
		"fallback": "fmicon:row-horizontal",
	});
}

export default Component;
