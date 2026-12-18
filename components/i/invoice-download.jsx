import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/avyamnv9s.css';
import '../../css/p/pyhu6ku8f.css';
import '../../css/w/w169wwp-q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="avyamnv9s"/><path class="pyhu6ku8f"/><line x1="12" x2="12" y1="8" y2="9.75"/><path class="w169wwp-q"/></g>`,
		"fallback": "nodo:invoice-download",
	});
}

export default Component;
