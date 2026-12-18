import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/obp4hw1an.css';
import '../../css/x/xc1zn0pnu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="obp4hw1an"/><path class="xc1zn0pnu"/></g>`,
		"fallback": "nodo:egg",
	});
}

export default Component;
