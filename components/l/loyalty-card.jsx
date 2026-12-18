import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sfuyqj3rc.css';
import '../../css/c/c4168mb1g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="sfuyqj3rc"/><path class="c4168mb1g"/><line x1="14.5" x2="18.5" y1="10.25" y2="10.25"/><line x1="14.5" x2="17" y1="13.75" y2="13.75"/></g>`,
		"fallback": "nodo:loyalty-card",
	});
}

export default Component;
