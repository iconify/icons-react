import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lk24f1gqk.css';
import '../../css/v/v8inp6bsu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lk24f1gqk"/><path class="v8inp6bsu"/></g>`,
		"fallback": "kineticons:heart-handshake-duotone",
	});
}

export default Component;
