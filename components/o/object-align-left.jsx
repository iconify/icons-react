import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c1zpxy1rf.css';
import '../../css/o/opsmoubkw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="3.5" x2="3.5" y1="3" y2="21"/><rect class="c1zpxy1rf"/><rect class="opsmoubkw"/></g>`,
		"fallback": "nodo:object-align-left",
	});
}

export default Component;
