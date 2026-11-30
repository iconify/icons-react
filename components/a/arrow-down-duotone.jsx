import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d5y-5-brx.css';
import '../../css/i/ihitc5bnd.css';
import '../../css/w/wew0vnk_n.css';
import '../../css/g/gm7kazb-p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="d5y-5-brx"/><path class="ihitc5bnd"/><path class="wew0vnk_n"/><path class="gm7kazb-p"/></g>`,
		"fallback": "kineticons:arrow-down-duotone",
	});
}

export default Component;
