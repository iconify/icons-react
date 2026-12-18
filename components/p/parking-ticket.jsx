import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/ljmo0qboe.css';
import '../../css/g/g15vdbcor.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ljmo0qboe"/><path class="g15vdbcor"/></g>`,
		"fallback": "nodo:parking-ticket",
	});
}

export default Component;
