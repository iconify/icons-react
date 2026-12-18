import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v15pb7pyq.css';
import '../../css/p/pddes_5yo.css';
import '../../css/v/vcpligbsu.css';
import '../../css/s/s7hh-sbes.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v15pb7pyq"/><path class="pddes_5yo"/><circle class="vcpligbsu"/><path class="s7hh-sbes"/></g>`,
		"fallback": "nodo:dragon",
	});
}

export default Component;
