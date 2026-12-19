import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o-wij4pyx.css';
import '../../css/v/vd50qd1jd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o-wij4pyx"/><path class="vd50qd1jd"/></g>`,
		"fallback": "fmicon:screenmirroring-broken",
	});
}

export default Component;
