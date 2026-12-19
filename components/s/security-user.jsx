import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gldh0u24r.css';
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
		"content": `<g class="hntgybcog"><path class="gldh0u24r"/><path class="gpsdhhlmx"/><path class="ot_x5mben"/></g>`,
		"fallback": "fmicon:security-user",
	});
}

export default Component;
