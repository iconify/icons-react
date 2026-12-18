import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/btfs9t5yz.css';
import '../../css/k/kluts0boh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="btfs9t5yz"/><path class="kluts0boh"/></g>`,
		"fallback": "nodo:mallet",
	});
}

export default Component;
