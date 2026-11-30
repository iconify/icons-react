import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vtbegvb4p.css';
import '../../css/i/irle5z6zy.css';
import '../../css/e/e8uv0pb6o.css';
import '../../css/d/dnqz908jw.css';
import '../../css/e/ebqdv0b7e.css';
import '../../css/j/jmx652bhe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vtbegvb4p"/><path class="irle5z6zy"/><path class="e8uv0pb6o"/><path class="dnqz908jw"/><path class="ebqdv0b7e"/><path class="jmx652bhe"/></g>`,
		"fallback": "kineticons:pilcrow-duotone",
	});
}

export default Component;
