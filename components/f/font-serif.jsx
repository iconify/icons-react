import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lgc4ljb9c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lgc4ljb9c"/><line x1="7.56" x2="16.44" y1="14" y2="14"/><line x1="3.5" x2="8" y1="19.5" y2="19.5"/><line x1="16" x2="20.5" y1="19.5" y2="19.5"/><line x1="9" x2="12" y1="3.5" y2="3.5"/></g>`,
		"fallback": "nodo:font-serif",
	});
}

export default Component;
