import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rai1gacvo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rai1gacvo"/><line x1="10" x2="10" y1="3" y2="5.5"/><line x1="3" x2="5.5" y1="10" y2="10"/><line x1="5.25" x2="6.75" y1="5.25" y2="6.75"/><line x1="13.75" x2="15.25" y1="6.25" y2="4.75"/><line x1="6.25" x2="4.75" y1="13.75" y2="15.25"/></g>`,
		"fallback": "nodo:pointer-click",
	});
}

export default Component;
