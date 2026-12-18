import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/ras55jyds.css';
import '../../css/p/p3wjr-b1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ras55jyds"/><path class="p3wjr-b1q"/></g>`,
		"fallback": "nodo:thumbs-down",
	});
}

export default Component;
