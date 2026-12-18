import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dj7qlgt8a.css';
import '../../css/m/m8nbw6b_v.css';
import '../../css/t/t3cq-6bmu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="dj7qlgt8a"/><circle class="m8nbw6b_v"/><path class="t3cq-6bmu"/></g>`,
		"fallback": "nodo:item-tracker",
	});
}

export default Component;
