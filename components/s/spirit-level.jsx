import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ogvy9oxol.css';
import '../../css/k/k5cuun4bu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ogvy9oxol"/><line x1="8.25" x2="8.25" y1="10" y2="14"/><line x1="15.75" x2="15.75" y1="10" y2="14"/><circle class="k5cuun4bu"/></g>`,
		"fallback": "nodo:spirit-level",
	});
}

export default Component;
