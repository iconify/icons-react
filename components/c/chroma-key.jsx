import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/inxahnbet.css';
import '../../css/n/nupsc4bkw.css';
import '../../css/k/ke4ug0b-p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="inxahnbet"/><line x1="3" x2="21" y1="4" y2="4"/><circle class="nupsc4bkw"/><path class="ke4ug0b-p"/></g>`,
		"fallback": "nodo:chroma-key",
	});
}

export default Component;
