import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j5g3u6b0q.css';
import '../../css/c/chs_06w8q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="j5g3u6b0q"/><line x1="6.5" x2="16.5" y1="9" y2="9"/><path class="chs_06w8q"/><line x1="12" x2="12" y1="14" y2="21"/></g>`,
		"fallback": "nodo:one-way-sign",
	});
}

export default Component;
