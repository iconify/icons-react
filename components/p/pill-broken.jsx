import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/abl0ogete.css';
import '../../css/f/fyqknmz5x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path pathLength="100" class="abl0ogete"/><path class="fyqknmz5x"/></g>`,
		"fallback": "fmicon:pill-broken",
	});
}

export default Component;
