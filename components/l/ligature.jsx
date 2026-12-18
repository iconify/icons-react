import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/izln-7bcg.css';
import '../../css/b/bf25gkout.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="izln-7bcg"/><path class="bf25gkout"/></g>`,
		"fallback": "nodo:ligature",
	});
}

export default Component;
