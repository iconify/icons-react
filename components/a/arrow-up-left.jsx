import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/ropq4jbek.css';
import '../../css/w/wzev5bbgk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ropq4jbek"/><path class="wzev5bbgk"/></g>`,
		"fallback": "kineticons:arrow-up-left",
	});
}

export default Component;
