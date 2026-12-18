import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/y/y6x57nb8d.css';
import '../../css/k/kiitzlbda.css';
import '../../css/t/tli3onbbv.css';
import '../../css/g/g3u5ubcbv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="y6x57nb8d"/><path class="kiitzlbda"/><path class="tli3onbbv"/><path class="g3u5ubcbv"/></g>`,
		"fallback": "biskit:euro-square",
	});
}

export default Component;
