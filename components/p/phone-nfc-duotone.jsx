import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/y/ya-zj9bzc.css';
import '../../css/k/k70dtxn9w.css';
import '../../css/o/oyh722gtz.css';
import '../../css/s/swa2_qbpn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="ya-zj9bzc"/><path class="k70dtxn9w"/><path class="oyh722gtz"/><path class="swa2_qbpn"/></g>`,
		"fallback": "kineticons:phone-nfc-duotone",
	});
}

export default Component;
