import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sa17t3csh.css';
import '../../css/q/qi03ktbpq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="sa17t3csh"/><path class="qi03ktbpq"/></g>`,
		"fallback": "nodo:drawing-tablet",
	});
}

export default Component;
