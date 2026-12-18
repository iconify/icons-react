import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e1gi2wbri.css';
import '../../css/g/g3dpk-b1r.css';
import '../../css/k/k5cuun4bu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e1gi2wbri"/><path class="g3dpk-b1r"/><line x1="16.5" x2="21" y1="12" y2="12"/><circle class="k5cuun4bu"/></g>`,
		"fallback": "nodo:maze",
	});
}

export default Component;
