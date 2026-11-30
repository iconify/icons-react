import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z_fuppbxa.css';
import '../../css/q/q6eafnrst.css';
import '../../css/s/squvz7s8x.css';
import '../../css/h/h5aasnoaq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z_fuppbxa"/><path class="q6eafnrst"/><path class="squvz7s8x"/><path class="h5aasnoaq"/></g>`,
		"fallback": "kineticons:link-off",
	});
}

export default Component;
