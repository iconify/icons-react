import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/f/fh9_5dbvm.css';
import '../../css/v/vfyh4x4wc.css';
import '../../css/h/hn2fqz15n.css';
import '../../css/u/uxur33nut.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="fh9_5dbvm"/><path class="vfyh4x4wc"/><path class="hn2fqz15n"/><path class="uxur33nut"/></g>`,
		"fallback": "biskit:user-circle",
	});
}

export default Component;
