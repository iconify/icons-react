import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tens5kz8t.css';
import '../../css/h/hhw1egb-p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tens5kz8t"/><path class="hhw1egb-p"/></g>`,
		"fallback": "fmicon:magic-star-bulk",
	});
}

export default Component;
