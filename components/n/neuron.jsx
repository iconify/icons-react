import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ct-hx0bqz.css';
import '../../css/l/l9gr05bcl.css';
import '../../css/g/g_ft5vbie.css';
import '../../css/b/bmyrl84rk.css';
import '../../css/i/io5oyfbdg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ct-hx0bqz"/><circle class="l9gr05bcl"/><path class="g_ft5vbie"/><circle class="bmyrl84rk"/><circle class="io5oyfbdg"/></g>`,
		"fallback": "nodo:neuron",
	});
}

export default Component;
