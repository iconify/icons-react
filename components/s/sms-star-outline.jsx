import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/ra99p_der.css';
import '../../css/l/lyw5ijy4a.css';
import '../../css/t/todlbhblq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ra99p_der"/><path class="lyw5ijy4a"/><path class="todlbhblq"/></g>`,
		"fallback": "fmicon:sms-star-outline",
	});
}

export default Component;
