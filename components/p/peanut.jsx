import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q4i39zbfo.css';
import '../../css/y/y7mx84baa.css';
import '../../css/n/nr9bwi8rr.css';
import '../../css/e/e3353_j-s.css';
import '../../css/g/gpkfmybbw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q4i39zbfo"/><circle class="y7mx84baa"/><circle class="nr9bwi8rr"/><circle class="e3353_j-s"/><circle class="gpkfmybbw"/></g>`,
		"fallback": "nodo:peanut",
	});
}

export default Component;
