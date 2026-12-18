import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rn6-4lzfl.css';
import '../../css/g/gradl1bjs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rn6-4lzfl"/><line x1="13" x2="17" y1="12" y2="12"/><circle class="gradl1bjs"/></g>`,
		"fallback": "nodo:tournament-bracket",
	});
}

export default Component;
