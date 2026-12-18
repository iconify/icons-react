import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f19k91bli.css';
import '../../css/b/bckpzvblb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f19k91bli"/><line x1="5" x2="19" y1="13.25" y2="13.25"/><line x1="5" x2="19" y1="17.25" y2="17.25"/><path class="bckpzvblb"/></g>`,
		"fallback": "nodo:pancakes",
	});
}

export default Component;
