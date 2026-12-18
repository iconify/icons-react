import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ywqchkbzx.css';
import '../../css/r/rmixtsblo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ywqchkbzx"/><path class="rmixtsblo"/></g>`,
		"fallback": "nodo:paper-stack",
	});
}

export default Component;
