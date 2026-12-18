import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mcqwtac6a.css';
import '../../css/j/juvlf4icn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mcqwtac6a"/><rect class="juvlf4icn"/><line x1="11" x2="11" y1="10" y2="15"/></g>`,
		"fallback": "nodo:condom",
	});
}

export default Component;
