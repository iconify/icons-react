import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a-vmczbum.css';
import '../../css/k/k7ffaaber.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="a-vmczbum"/><line x1="10.5" x2="13.5" y1="7.5" y2="7.5"/><path class="k7ffaaber"/></g>`,
		"fallback": "nodo:access-point",
	});
}

export default Component;
