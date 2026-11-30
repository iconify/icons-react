import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fryb3hbmk.css';
import '../../css/y/y-imyrbtx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fryb3hbmk"/><path class="y-imyrbtx"/></g>`,
		"fallback": "kineticons:chevron-down-duotone",
	});
}

export default Component;
