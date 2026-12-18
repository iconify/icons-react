import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rprfjjb2t.css';
import '../../css/h/hik6v8b5h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rprfjjb2t"/><line x1="12" x2="12" y1="14" y2="8.5"/><path class="hik6v8b5h"/></g>`,
		"fallback": "nodo:houseplant",
	});
}

export default Component;
