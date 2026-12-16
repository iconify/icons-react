import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/a/admmc5k7u.css';
import '../../css/x/xjhqtj43z.css';
import '../../css/v/vzmlgdclq.css';
import '../../css/w/wvlhj0b6d.css';
import '../../css/q/q8von8cnq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="admmc5k7u wm-shadow"/><path class="xjhqtj43z"/><path class="vzmlgdclq"/><path class="wvlhj0b6d"/><path class="q8von8cnq"/></g>`,
		"fallback": "withicons-retro:bed-single",
	});
}

export default Component;
