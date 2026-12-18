import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xco9fqbta.css';
import '../../css/k/ke8sj2bfo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="xco9fqbta"/><line x1="12" x2="12" y1="3" y2="18.5"/><path class="ke8sj2bfo"/></g>`,
		"fallback": "nodo:step-into",
	});
}

export default Component;
