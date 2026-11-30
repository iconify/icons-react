import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ips9xfbbs.css';
import '../../css/v/vi05_d4yr.css';
import '../../css/j/jzhek-brp.css';
import '../../css/r/r2bwvtoqv.css';
import '../../css/n/n0ucn-0xs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ips9xfbbs"/><path class="vi05_d4yr"/><path class="jzhek-brp"/><path class="r2bwvtoqv"/><path class="n0ucn-0xs"/></g>`,
		"fallback": "kineticons:between-vertical-end-filled",
	});
}

export default Component;
