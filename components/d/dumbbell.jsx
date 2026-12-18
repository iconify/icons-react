import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/ugml4acgt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ugml4acgt"/><line x1="10.25" x2="13.75" y1="13.75" y2="10.25"/><line x1="6.5" x2="4.5" y1="17.5" y2="19.5"/><line x1="17.5" x2="19.5" y1="6.5" y2="4.5"/></g>`,
		"fallback": "nodo:dumbbell",
	});
}

export default Component;
