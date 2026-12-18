import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ef93dmbie.css';
import '../../css/c/cf9e4ucyv.css';
import '../../css/e/ekpdw-ouy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ef93dmbie"/><path class="cf9e4ucyv"/><circle class="ekpdw-ouy"/></g>`,
		"fallback": "nodo:wash-tub",
	});
}

export default Component;
