import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m53i5qbjy.css';
import '../../css/f/fqfqdr20t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="10.5" x2="21" y1="9.75" y2="8.25"/><path class="m53i5qbjy"/><line x1="19.5" x2="19.5" y1="13.5" y2="20.75"/><path class="fqfqdr20t"/><line x1="9.5" x2="19.5" y1="17.5" y2="17.5"/></g>`,
		"fallback": "nodo:school-desk",
	});
}

export default Component;
