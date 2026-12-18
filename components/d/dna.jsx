import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mpeoytb2i.css';
import '../../css/z/z2jff4b2b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mpeoytb2i"/><path class="z2jff4b2b"/><line x1="8.31" x2="15.69" y1="4.75" y2="4.75"/><line x1="15.69" x2="8.31" y1="10.25" y2="10.25"/><line x1="15.69" x2="8.31" y1="13.75" y2="13.75"/><line x1="8.31" x2="15.69" y1="19.25" y2="19.25"/></g>`,
		"fallback": "nodo:dna",
	});
}

export default Component;
