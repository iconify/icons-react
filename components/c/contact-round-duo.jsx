import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xwv7yviny.css';
import '../../css/h/hbl7pjx8z.css';
import '../../css/m/mbcrzs1oh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xwv7yviny"/><path class="hbl7pjx8z wm-a"/><path class="mbcrzs1oh"/></g>`,
		"fallback": "withicons:contact-round-duo",
	});
}

export default Component;
