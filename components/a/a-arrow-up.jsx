import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/l/lpghv7btg.css';
import '../../css/r/r467_g84u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="lpghv7btg"/><path class="r467_g84u"/></g>`,
		"fallback": "withicons-retro:a-arrow-up",
	});
}

export default Component;
