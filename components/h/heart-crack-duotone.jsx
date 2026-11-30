import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aoj63lb3u.css';
import '../../css/c/cfnyxxbjf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="aoj63lb3u"/><path class="cfnyxxbjf"/><path class="aoj63lb3u"/></g>`,
		"fallback": "kineticons:heart-crack-duotone",
	});
}

export default Component;
