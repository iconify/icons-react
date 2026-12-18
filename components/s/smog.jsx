import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/izc5ejwqy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="izc5ejwqy"/><line x1="3" x2="9" y1="5.5" y2="5.5"/><line x1="4.5" x2="10" y1="9" y2="9"/></g>`,
		"fallback": "nodo:smog",
	});
}

export default Component;
