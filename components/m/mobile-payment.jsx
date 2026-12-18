import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sen4-jebu.css';
import '../../css/o/o9bigiq7j.css';
import '../../css/l/lktg0g8-h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="sen4-jebu"/><path class="o9bigiq7j"/><line x1="7.5" x2="10" y1="17.75" y2="17.75"/><path class="lktg0g8-h"/></g>`,
		"fallback": "nodo:mobile-payment",
	});
}

export default Component;
