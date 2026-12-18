import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gzf28abpz.css';
import '../../css/s/sjoqvebgh.css';
import '../../css/h/hdz1jouwe.css';
import '../../css/c/cpjetnbte.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="gzf28abpz"/><path class="sjoqvebgh"/><circle class="hdz1jouwe"/><path class="cpjetnbte"/></g>`,
		"fallback": "nodo:debate",
	});
}

export default Component;
