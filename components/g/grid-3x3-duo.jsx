import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zdv2jph6r.css';
import '../../css/l/lg-8n1num.css';
import '../../css/s/s0oiepv6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zdv2jph6r"/><path class="lg-8n1num"/><path class="s0oiepv6v wm-a"/></g>`,
		"fallback": "withicons:grid-3x3-duo",
	});
}

export default Component;
