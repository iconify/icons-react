import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m5izxujgs.css';
import '../../css/x/xuqjvcc-h.css';
import '../../css/i/i8qv5acvc.css';
import '../../css/w/w28xdwj5g.css';
import '../../css/y/yg8iqfbjv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m5izxujgs"/><path class="xuqjvcc-h"/><path class="i8qv5acvc"/><path class="w28xdwj5g"/><path class="yg8iqfbjv"/></g>`,
		"fallback": "fmicon:quote-down-square-broken",
	});
}

export default Component;
