import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wsc0kdb9y.css';
import '../../css/v/v2_g7vh0j.css';
import '../../css/c/c3-0pdudf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wsc0kdb9y"/><path class="v2_g7vh0j"/><path class="c3-0pdudf"/></g>`,
		"fallback": "kineticons:zodiac-pisces",
	});
}

export default Component;
