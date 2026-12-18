import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m0rcozhyv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m0rcozhyv"/><line x1="3" x2="5" y1="12" y2="12"/><line x1="8.25" x2="10.25" y1="12" y2="12"/><line x1="13.75" x2="15.75" y1="12" y2="12"/><line x1="19" x2="21" y1="12" y2="12"/></g>`,
		"fallback": "nodo:flip-vertical",
	});
}

export default Component;
