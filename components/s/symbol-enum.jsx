import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hb5cj9b1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hb5cj9b1j"/><line x1="10" x2="20.5" y1="5.5" y2="5.5"/><line x1="10" x2="18" y1="12" y2="12"/><line x1="10" x2="19" y1="18.5" y2="18.5"/></g>`,
		"fallback": "nodo:symbol-enum",
	});
}

export default Component;
