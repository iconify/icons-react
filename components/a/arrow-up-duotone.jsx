import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n7dno0bmk.css';
import '../../css/l/l-usy9b3i.css';
import '../../css/l/lurjcz9uc.css';
import '../../css/c/ce8hefgru.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n7dno0bmk"/><path class="l-usy9b3i"/><path class="lurjcz9uc"/><path class="ce8hefgru"/></g>`,
		"fallback": "kineticons:arrow-up-duotone",
	});
}

export default Component;
