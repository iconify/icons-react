import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e7z9mm8fb.css';
import '../../css/x/xhoh5ub6f.css';
import '../../css/h/h_mhg4bwp.css';
import '../../css/n/nb5h7x93y.css';
import '../../css/s/slkf7r95s.css';
import '../../css/r/rt7iyh-yh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e7z9mm8fb"/><path class="xhoh5ub6f"/><path class="h_mhg4bwp"/><path class="nb5h7x93y"/><path class="slkf7r95s"/><path class="rt7iyh-yh"/></g>`,
		"fallback": "kineticons:ship-duotone",
	});
}

export default Component;
