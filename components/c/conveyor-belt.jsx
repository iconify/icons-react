import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ip1rv0bwy.css';
import '../../css/z/zmjqr-6xz.css';
import '../../css/x/xeu1mhbzu.css';
import '../../css/n/nodj-qb6p.css';
import '../../css/v/v0fxc2rbb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ip1rv0bwy"/><circle class="zmjqr-6xz"/><circle class="xeu1mhbzu"/><circle class="nodj-qb6p"/><line x1="8" x2="8" y1="16.5" y2="21"/><line x1="16" x2="16" y1="16.5" y2="21"/><rect class="v0fxc2rbb"/><line x1="4.5" x2="8.5" y1="5.25" y2="5.25"/><line x1="6" x2="8.5" y1="7.75" y2="7.75"/></g>`,
		"fallback": "nodo:conveyor-belt",
	});
}

export default Component;
