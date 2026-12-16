import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tre0xab3z.css';
import '../../css/w/wvwug-bww.css';
import '../../css/d/d-xt1p3ra.css';
import '../../css/q/qasgbac5t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tre0xab3z wm-a"/><path class="wm-a wvwug-bww"/><path class="d-xt1p3ra wm-k"/><path class="qasgbac5t wm-a"/></g>`,
		"fallback": "withicons:cable-car-duo",
	});
}

export default Component;
