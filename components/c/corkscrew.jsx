import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qnzfkkw5i.css';
import '../../css/j/jys1r2sds.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="qnzfkkw5i"/><line x1="12" x2="12" y1="6.5" y2="9"/><path class="jys1r2sds"/></g>`,
		"fallback": "nodo:corkscrew",
	});
}

export default Component;
