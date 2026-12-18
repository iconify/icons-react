import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s_eyj5c3w.css';
import '../../css/c/cu1zqobyh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s_eyj5c3w"/><path class="cu1zqobyh"/><line x1="2.75" x2="21.25" y1="19.5" y2="19.5"/></g>`,
		"fallback": "nodo:rock",
	});
}

export default Component;
