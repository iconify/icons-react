import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/a/am4caf5_m.css';
import '../../css/g/g0279mbgu.css';
import '../../css/l/lu9lwab4l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="am4caf5_m"/><path class="g0279mbgu wm-a"/><path class="lu9lwab4l wm-s"/></g>`,
		"fallback": "withicons:hospital-bed-solid",
	});
}

export default Component;
