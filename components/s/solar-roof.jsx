import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o2ui0m4ew.css';
import '../../css/o/ocoee6bfb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o2ui0m4ew"/><path class="ocoee6bfb"/><line x1="15.75" x2="18" y1="9.25" y2="7"/><line x1="10.5" x2="10.5" y1="20.5" y2="17.5"/><line x1="13.5" x2="13.5" y1="20.5" y2="17.5"/></g>`,
		"fallback": "nodo:solar-roof",
	});
}

export default Component;
