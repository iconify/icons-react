import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l7jz30byf.css';
import '../../css/d/d6b09nbzo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l7jz30byf"/><path class="d6b09nbzo"/></g>`,
		"fallback": "nodo:turn-slight-left",
	});
}

export default Component;
