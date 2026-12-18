import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vjyg-qbtu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vjyg-qbtu"/><line x1="12" x2="12" y1="10" y2="20.5"/><line x1="4.5" x2="19.5" y1="13.5" y2="13.5"/><line x1="4.5" x2="19.5" y1="17" y2="17"/></g>`,
		"fallback": "nodo:safety-vest",
	});
}

export default Component;
