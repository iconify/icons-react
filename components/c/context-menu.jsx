import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b_vcg3bau.css';
import '../../css/e/epgk7kbnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b_vcg3bau"/><rect class="epgk7kbnd"/><line x1="13" x2="18" y1="13.75" y2="13.75"/><line x1="13" x2="18" y1="17.25" y2="17.25"/></g>`,
		"fallback": "nodo:context-menu",
	});
}

export default Component;
