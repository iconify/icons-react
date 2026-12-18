import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x3wyelc1h.css';
import '../../css/n/nnv5q4bte.css';
import '../../css/c/c9gv-pvqs.css';
import '../../css/g/g4tnmub-p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x3wyelc1h"/><circle class="nnv5q4bte"/><circle class="c9gv-pvqs"/><circle class="g4tnmub-p"/></g>`,
		"fallback": "nodo:ternary",
	});
}

export default Component;
