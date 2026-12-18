import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gnwak9bsi.css';
import '../../css/j/j9xfchxcx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gnwak9bsi"/><path class="j9xfchxcx"/></g>`,
		"fallback": "nodo:hearing-aid",
	});
}

export default Component;
