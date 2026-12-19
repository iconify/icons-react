import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wxyo6y4dz.css';
import '../../css/m/mkt34odrg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wxyo6y4dz"/><path class="mkt34odrg"/></g>`,
		"fallback": "fmicon:note-school-learning-bulk",
	});
}

export default Component;
