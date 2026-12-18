import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zovzk0b9k.css';
import '../../css/b/b226m6b-r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="zovzk0b9k"/><path class="b226m6b-r"/><line x1="7.5" x2="16.5" y1="6" y2="6"/></g>`,
		"fallback": "nodo:ring",
	});
}

export default Component;
