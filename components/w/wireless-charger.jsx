import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/htx1fu6bc.css';
import '../../css/y/yrexiwryr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="htx1fu6bc"/><path class="yrexiwryr"/></g>`,
		"fallback": "kubai-line:wireless-charger",
	});
}

export default Component;
