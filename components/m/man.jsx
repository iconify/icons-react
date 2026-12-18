import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e9-7-8-2z.css';
import '../../css/n/nn-i4z6ob.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="e9-7-8-2z"/><path class="nn-i4z6ob"/><line x1="10.25" x2="10.25" y1="15.5" y2="21"/><line x1="13.75" x2="13.75" y1="15.5" y2="21"/><line x1="8.75" x2="6.5" y1="12.25" y2="16"/><line x1="15.25" x2="17.5" y1="12.25" y2="16"/></g>`,
		"fallback": "nodo:man",
	});
}

export default Component;
