import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/z/zw8l_q_pp.css';
import '../../css/f/fgclpn04i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g clip-rule="evenodd" class="n1lsf0bnc"><path class="zw8l_q_pp"/><path class="fgclpn04i"/></g>`,
		"fallback": "lucide-extended:camcorder-filled",
	});
}

export default Component;
