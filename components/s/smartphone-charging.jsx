import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/h0j3z-_az.css';
import '../../css/m/m3poykbwu.css';
import '../../css/p/p64ci0bcq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="h0j3z-_az"/><path class="m3poykbwu"/><path class="p64ci0bcq"/></g>`,
		"fallback": "kubai-line:smartphone-charging",
	});
}

export default Component;
