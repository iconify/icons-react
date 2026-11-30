import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gd7_aoexf.css';
import '../../css/j/ji96y7sxn.css';
import '../../css/j/jhqy64-ot.css';
import '../../css/w/w-pebbcox.css';
import '../../css/g/gmmc35f2l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gd7_aoexf"/><path class="ji96y7sxn"/><path class="jhqy64-ot"/><path class="w-pebbcox"/><path class="gmmc35f2l"/><path class="ji96y7sxn"/></g>`,
		"fallback": "kineticons:mail-badge-duotone",
	});
}

export default Component;
