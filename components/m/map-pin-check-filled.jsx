import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tdp9qybnq.css';
import '../../css/e/e48vk-gnp.css';
import '../../css/g/g-kmxqb-l.css';
import '../../css/h/h-z8tqb8d.css';
import '../../css/i/i_o-jpbsy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tdp9qybnq"/><path class="e48vk-gnp"/><path class="g-kmxqb-l"/><path class="h-z8tqb8d"/><path class="i_o-jpbsy"/></g>`,
		"fallback": "kineticons:map-pin-check-filled",
	});
}

export default Component;
