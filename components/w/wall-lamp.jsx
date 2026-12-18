import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g5wxj5bhj.css';
import '../../css/u/u-nnsgmvu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="g5wxj5bhj"/><path class="u-nnsgmvu"/></g>`,
		"fallback": "nodo:wall-lamp",
	});
}

export default Component;
