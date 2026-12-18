import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/je_-esb4f.css';
import '../../css/a/aub2mo1sc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="je_-esb4f"/><path class="aub2mo1sc"/></g>`,
		"fallback": "nodo:link-check",
	});
}

export default Component;
