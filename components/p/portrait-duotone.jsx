import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mp0741b_g.css';
import '../../css/j/jzd4ofkmu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mp0741b_g secondary"/><path class="jzd4ofkmu primary"/></g>`,
		"fallback": "iconaut:portrait-duotone",
	});
}

export default Component;
