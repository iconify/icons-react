import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/obp4hw1an.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="obp4hw1an"/><line x1="5.75" x2="18.25" y1="11" y2="11"/><line x1="12" x2="12" y1="6.5" y2="8.5"/><line x1="8.5" x2="8.5" y1="13.75" y2="15.25"/><line x1="12" x2="12" y1="13.75" y2="16"/><line x1="15.5" x2="15.5" y1="13.75" y2="15.25"/></g>`,
		"fallback": "nodo:egg-timer",
	});
}

export default Component;
