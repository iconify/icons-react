import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fhqetvbzy.css';
import '../../css/e/e-2-i017w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="fhqetvbzy"/><line x1="12" x2="12" y1="2.75" y2="9.25"/><line x1="12" x2="12" y1="14.75" y2="21.25"/><circle class="e-2-i017w"/></g>`,
		"fallback": "nodo:compare",
	});
}

export default Component;
