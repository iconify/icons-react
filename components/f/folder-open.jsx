import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p5sfc0xtr.css';
import '../../css/p/p4exi7h5q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p5sfc0xtr"/><path class="p4exi7h5q"/></g>`,
		"fallback": "nodo:folder-open",
	});
}

export default Component;
