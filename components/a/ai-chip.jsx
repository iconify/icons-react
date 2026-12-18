import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zutqksbqk.css';
import '../../css/e/e90887a6i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="zutqksbqk"/><path class="e90887a6i"/></g>`,
		"fallback": "nodo:ai-chip",
	});
}

export default Component;
