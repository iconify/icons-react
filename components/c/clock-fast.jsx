import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z8f5c5hav.css';
import '../../css/a/a2nb8zv1h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z8f5c5hav"/><path class="a2nb8zv1h"/><line x1="4" x2="8" y1="8.5" y2="8.5"/><line x1="2.75" x2="7" y1="12" y2="12"/><line x1="4" x2="8" y1="15.5" y2="15.5"/></g>`,
		"fallback": "nodo:clock-fast",
	});
}

export default Component;
