import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/bxze12v4o.css';
import '../../css/m/muv4v3beb.css';
import '../../css/r/rajxuovkf.css';
import '../../css/y/yi0licr8b.css';
import '../../css/m/mldxuzbqi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="bxze12v4o wm-shadow"/><path class="muv4v3beb"/><path class="rajxuovkf"/><path class="yi0licr8b"/><path class="mldxuzbqi"/></g>`,
		"fallback": "withicons-retro:chart-bubble",
	});
}

export default Component;
