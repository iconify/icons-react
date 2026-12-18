import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/refzk_bzh.css';
import '../../css/l/l95l3wyfy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="refzk_bzh"/><line x1="9.5" x2="9.5" y1="2.75" y2="6.5"/><line x1="14.5" x2="14.5" y1="2.75" y2="6.5"/><path class="l95l3wyfy"/></g>`,
		"fallback": "nodo:powerline-adapter",
	});
}

export default Component;
