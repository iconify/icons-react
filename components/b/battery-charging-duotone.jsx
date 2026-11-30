import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ip_w9gb5l.css';
import '../../css/z/zkpx4iysb.css';
import '../../css/u/u0kxslbxd.css';
import '../../css/m/mhemkvj0k.css';
import '../../css/h/hhfsv1b7b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ip_w9gb5l"/><path class="zkpx4iysb"/><path class="u0kxslbxd"/><path class="mhemkvj0k"/><path class="hhfsv1b7b"/></g>`,
		"fallback": "kineticons:battery-charging-duotone",
	});
}

export default Component;
