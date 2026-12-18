import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s4o55qbyp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s4o55qbyp"/><line x1="3.5" x2="7.5" y1="6" y2="6"/><line x1="3.5" x2="20.5" y1="16" y2="16"/><line x1="3.5" x2="14" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:annotate",
	});
}

export default Component;
