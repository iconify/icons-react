import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/osw5dkuqd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="osw5dkuqd"/><line x1="15.5" x2="15.5" y1="7" y2="17"/><line x1="3" x2="8.5" y1="12" y2="12"/><line x1="15.5" x2="21" y1="12" y2="12"/></g>`,
		"fallback": "nodo:diode",
	});
}

export default Component;
