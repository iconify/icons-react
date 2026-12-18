import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r8rsbnfrw.css';
import '../../css/z/zh0v67dmv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="r8rsbnfrw"/><path class="zh0v67dmv"/></g>`,
		"fallback": "nodo:ant",
	});
}

export default Component;
