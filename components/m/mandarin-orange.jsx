import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/elo6p4_by.css';
import '../../css/q/qtz5_5n-o.css';
import '../../css/l/lk2390bfz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="elo6p4_by"/><path class="qtz5_5n-o wm-a"/><path class="lk2390bfz"/></g>`,
		"fallback": "withicons:mandarin-orange",
	});
}

export default Component;
