import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tyo-r7waf.css';
import '../../css/l/ll08nvb9t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tyo-r7waf"/><path class="ll08nvb9t"/></g>`,
		"fallback": "nodo:arrow-u-up-left",
	});
}

export default Component;
