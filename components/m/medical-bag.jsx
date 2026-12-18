import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kw8xtfbfs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kw8xtfbfs"/><line x1="3" x2="21" y1="11" y2="11"/><line x1="12" x2="12" y1="13.75" y2="18.25"/><line x1="9.75" x2="14.25" y1="16" y2="16"/></g>`,
		"fallback": "nodo:medical-bag",
	});
}

export default Component;
