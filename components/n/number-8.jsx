import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ozhlzi40z.css';
import '../../css/x/xy4cuwbsr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ozhlzi40z"/><circle class="xy4cuwbsr"/></g>`,
		"fallback": "nodo:number-8",
	});
}

export default Component;
