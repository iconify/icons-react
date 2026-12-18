import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z38fyt7kj.css';
import '../../css/c/cfxjg5bht.css';
import '../../css/e/etoy27bpq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z38fyt7kj"/><line x1="12" x2="12" y1="3.5" y2="10.25"/><circle class="cfxjg5bht"/><rect class="etoy27bpq"/></g>`,
		"fallback": "nodo:pen-tool",
	});
}

export default Component;
