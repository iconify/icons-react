import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mja955j-z.css';
import '../../css/b/b06x60i_s.css';
import '../../css/l/ltjyy7--l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mja955j-z"/><path class="b06x60i_s"/><path class="ltjyy7--l"/><path class="mja955j-z"/></g>`,
		"fallback": "kineticons:phone-call-duotone",
	});
}

export default Component;
