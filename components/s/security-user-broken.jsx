import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j8odrccoj.css';
import '../../css/g/gpsdhhlmx.css';
import '../../css/o/ot_x5mben.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="j8odrccoj"/><path class="gpsdhhlmx"/><path class="ot_x5mben"/></g>`,
		"fallback": "fmicon:security-user-broken",
	});
}

export default Component;
