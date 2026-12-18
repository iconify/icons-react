import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/badi6cbxt.css';
import '../../css/e/e5smytbqk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="badi6cbxt"/><path class="e5smytbqk"/></g>`,
		"fallback": "nodo:history-search",
	});
}

export default Component;
