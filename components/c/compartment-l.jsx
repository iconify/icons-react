import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y9sc_joxu.css';
import '../../css/s/sc0j3xb7o.css';
import '../../css/p/pmlw7qb8u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y9sc_joxu"/><rect class="sc0j3xb7o"/><path class="pmlw7qb8u"/></g>`,
		"fallback": "siunta:compartment-l",
	});
}

export default Component;
