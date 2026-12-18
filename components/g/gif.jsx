import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sfuyqj3rc.css';
import '../../css/v/vcynvubjy.css';
import '../../css/q/q3ohzhoct.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="sfuyqj3rc"/><path class="vcynvubjy"/><line x1="12.5" x2="12.5" y1="8.25" y2="15.75"/><path class="q3ohzhoct"/></g>`,
		"fallback": "nodo:gif",
	});
}

export default Component;
