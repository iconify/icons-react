import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a6p68lpoe.css';
import '../../css/v/vkkqk5bct.css';
import '../../css/u/u68nk_wpb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a6p68lpoe"/><path class="vkkqk5bct"/><circle class="u68nk_wpb"/></g>`,
		"fallback": "nodo:squirrel",
	});
}

export default Component;
