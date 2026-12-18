import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/spnk7tb4k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="12" x2="12" y1="2.75" y2="12.5"/><path class="spnk7tb4k"/><line x1="3.75" x2="20.25" y1="20.5" y2="20.5"/></g>`,
		"fallback": "nodo:plunger",
	});
}

export default Component;
