import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a15wedbsg.css';
import '../../css/r/rzyzgqcqn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a15wedbsg"/><circle class="rzyzgqcqn"/></g>`,
		"fallback": "nodo:iris-scan",
	});
}

export default Component;
