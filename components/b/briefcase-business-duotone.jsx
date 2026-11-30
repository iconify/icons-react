import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/veojbacef.css';
import '../../css/x/x9ahn40kq.css';
import '../../css/p/p3g_bpgii.css';
import '../../css/a/a527fvb7j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="veojbacef"/><path class="x9ahn40kq"/><path class="p3g_bpgii"/><path class="a527fvb7j"/><path class="veojbacef"/></g>`,
		"fallback": "kineticons:briefcase-business-duotone",
	});
}

export default Component;
