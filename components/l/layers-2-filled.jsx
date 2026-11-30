import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m85gjobke.css';
import '../../css/g/gq3xg2btq.css';
import '../../css/m/m62jd9vdd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="m85gjobke"/><path class="gq3xg2btq"/><path class="m62jd9vdd"/></g>`,
		"fallback": "kineticons:layers-2-filled",
	});
}

export default Component;
