import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dkoj9uk9t.css';
import '../../css/o/olxpkrbch.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dkoj9uk9t"/><line x1="7" x2="17" y1="9.5" y2="20.5"/><line x1="17" x2="7" y1="9.5" y2="20.5"/><path class="olxpkrbch"/></g>`,
		"fallback": "nodo:ironing-board",
	});
}

export default Component;
