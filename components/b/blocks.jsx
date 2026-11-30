import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mwizxcchw.css';
import '../../css/c/cgqd_m2ng.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mwizxcchw"/><path class="cgqd_m2ng"/></g>`,
		"fallback": "kineticons:blocks",
	});
}

export default Component;
