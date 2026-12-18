import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t88z8mbby.css';
import '../../css/u/u6yp9sbht.css';
import '../../css/k/kzij5__dv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="t88z8mbby"/><path class="u6yp9sbht"/><line x1="13.75" x2="16.5" y1="8.5" y2="4.75"/><path class="kzij5__dv"/></g>`,
		"fallback": "nodo:statue",
	});
}

export default Component;
