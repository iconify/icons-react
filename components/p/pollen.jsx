import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xnmflpbyg.css';
import '../../css/w/wkzbn8sxg.css';
import '../../css/w/w46n72b_i.css';
import '../../css/e/efpiyaclz.css';
import '../../css/p/pzho6vrsz.css';
import '../../css/c/c-tejw8lm.css';
import '../../css/d/d85jctb0z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xnmflpbyg"/><circle class="wkzbn8sxg"/><line x1="8.5" x2="8.5" y1="15.5" y2="21"/><circle class="w46n72b_i"/><circle class="efpiyaclz"/><circle class="pzho6vrsz"/><circle class="c-tejw8lm"/><circle class="d85jctb0z"/></g>`,
		"fallback": "nodo:pollen",
	});
}

export default Component;
