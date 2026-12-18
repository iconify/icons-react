import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gq5nl5gjo.css';
import '../../css/w/w4gi7jnve.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="gq5nl5gjo"/><line x1="3" x2="21" y1="9.5" y2="9.5"/><line x1="10" x2="7.5" y1="4" y2="9.5"/><line x1="16" x2="13.5" y1="4" y2="9.5"/><path class="w4gi7jnve"/></g>`,
		"fallback": "nodo:movie-trailer",
	});
}

export default Component;
