import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dle7zgsip.css';
import '../../css/t/tgxfi117d.css';
import '../../css/e/e7fjltb5i.css';
import '../../css/y/yazo7scbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dle7zgsip"/><path class="tgxfi117d"/><path class="e7fjltb5i"/><path class="yazo7scbq"/></g>`,
		"fallback": "kineticons:signpost-filled",
	});
}

export default Component;
