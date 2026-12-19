import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/j/jv8g2s4vm.css';
import '../../css/g/gdhwahbmu.css';
import '../../css/y/y-k0fsb5j.css';
import '../../css/b/bzva8abze.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="jv8g2s4vm"/><path class="gdhwahbmu"/></g><path class="y-k0fsb5j"/><path class="bzva8abze"/></g>`,
		"fallback": "fmicon:next-duotone",
	});
}

export default Component;
