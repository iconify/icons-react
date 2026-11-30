import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vp5d6kbfg.css';
import '../../css/x/xhoh5ub6f.css';
import '../../css/v/v3erjuijs.css';
import '../../css/g/g0sko_nvk.css';
import '../../css/d/dae-iqbwf.css';
import '../../css/y/yi4c0ob8q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vp5d6kbfg"/><path class="xhoh5ub6f"/><path class="v3erjuijs"/><path class="g0sko_nvk"/><path class="dae-iqbwf"/><path class="yi4c0ob8q"/><path class="vp5d6kbfg"/></g>`,
		"fallback": "kineticons:calendars-duotone",
	});
}

export default Component;
