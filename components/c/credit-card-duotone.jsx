import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zict2q9lv.css';
import '../../css/e/e_0ph1b8e.css';
import '../../css/o/ogms7d75c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zict2q9lv"/><path class="zict2q9lv"/><path class="e_0ph1b8e"/><path class="ogms7d75c"/></g>`,
		"fallback": "kineticons:credit-card-duotone",
	});
}

export default Component;
