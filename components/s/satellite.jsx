import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ons53cb4g.css';
import '../../css/j/j1abn2bkw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ons53cb4g"/><path class="j1abn2bkw"/></g>`,
		"fallback": "nodo:satellite",
	});
}

export default Component;
