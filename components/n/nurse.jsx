import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r8wxzetms.css';
import '../../css/q/qexqi5bar.css';
import '../../css/p/p2a29tbjw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r8wxzetms"/><circle class="qexqi5bar"/><path class="p2a29tbjw"/></g>`,
		"fallback": "nodo:nurse",
	});
}

export default Component;
