import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jab_5v0nc.css';
import '../../css/a/ar0nxgbmg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jab_5v0nc"/><path class="ar0nxgbmg"/></g>`,
		"fallback": "nodo:arrow-keys",
	});
}

export default Component;
