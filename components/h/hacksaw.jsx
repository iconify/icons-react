import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q00lchbyi.css';
import '../../css/y/y7yiddb6n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q00lchbyi"/><path class="y7yiddb6n"/></g>`,
		"fallback": "nodo:hacksaw",
	});
}

export default Component;
