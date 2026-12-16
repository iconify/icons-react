import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g-u2m1b3c.css';
import '../../css/p/ptgkjacwa.css';
import '../../css/z/zn7q-ccnq.css';
import '../../css/m/m883d4bwv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="g-u2m1b3c"/><path class="ptgkjacwa wm-a"/><path class="wm-a zn7q-ccnq"/><path class="m883d4bwv"/></g>`,
		"fallback": "withicons:messages-square-duo",
	});
}

export default Component;
