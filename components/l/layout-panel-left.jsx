import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qsswputna.css';
import '../../css/x/x3yd0zcyg.css';
import '../../css/j/j3_e5nm-v.css';
import '../../css/g/gxw17nbps.css';
import '../../css/f/fvury-90w.css';
import '../../css/f/fvo8-4uhl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="qsswputna wm-shadow"/><path class="x3yd0zcyg"/><path class="j3_e5nm-v"/><path class="gxw17nbps"/><path class="fvury-90w"/><path class="fvo8-4uhl"/></g>`,
		"fallback": "withicons-retro:layout-panel-left",
	});
}

export default Component;
