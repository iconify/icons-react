import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u31k43wmz.css';
import '../../css/l/lle0csb0y.css';
import '../../css/r/rx7vlzbbl.css';
import '../../css/w/wrt22p8pn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u31k43wmz"/><path class="lle0csb0y"/><circle class="rx7vlzbbl"/><path class="wrt22p8pn"/></g>`,
		"fallback": "nodo:mail-at",
	});
}

export default Component;
