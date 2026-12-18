import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f4zmedcfv.css';
import '../../css/b/b36niz7vv.css';
import '../../css/s/s_gqoybhj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f4zmedcfv"/><circle class="b36niz7vv"/><path class="s_gqoybhj"/></g>`,
		"fallback": "nodo:sleeping-bag",
	});
}

export default Component;
