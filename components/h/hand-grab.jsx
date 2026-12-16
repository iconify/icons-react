import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/f/fgqaoh3pl.css';
import '../../css/r/rv05ri67y.css';
import '../../css/x/x62ynccdy.css';
import '../../css/o/otzap0blr.css';
import '../../css/i/ivcj16bsm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="fgqaoh3pl wm-shadow"/><path class="rv05ri67y"/><path class="x62ynccdy"/><path class="otzap0blr"/><path class="ivcj16bsm"/></g>`,
		"fallback": "withicons-retro:hand-grab",
	});
}

export default Component;
