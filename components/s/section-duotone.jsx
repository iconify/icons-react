import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fce5y1orl.css';
import '../../css/l/lknad17nr.css';
import '../../css/w/ww7-qtgxa.css';
import '../../css/b/ba7bdy0rk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fce5y1orl"/><path class="lknad17nr"/><path class="ww7-qtgxa"/><path class="ba7bdy0rk"/></g>`,
		"fallback": "kineticons:section-duotone",
	});
}

export default Component;
