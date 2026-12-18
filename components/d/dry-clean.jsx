import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h_6yerdir.css';
import '../../css/a/a9vxo_1tp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="h_6yerdir"/><path class="a9vxo_1tp"/></g>`,
		"fallback": "nodo:dry-clean",
	});
}

export default Component;
