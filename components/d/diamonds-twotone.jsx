import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kp1yfnw-o.css';
import '../../css/l/l-6hjzb2m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kp1yfnw-o"/><path class="l-6hjzb2m"/></g>`,
		"fallback": "fmicon:diamonds-twotone",
	});
}

export default Component;
