import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zwsighbpn.css';
import '../../css/c/c_c8skher.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zwsighbpn"/><line x1="12" x2="12" y1="9.75" y2="18.5"/><path class="c_c8skher"/></g>`,
		"fallback": "nodo:flour",
	});
}

export default Component;
