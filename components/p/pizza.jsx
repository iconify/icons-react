import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m2jz3fbvq.css';
import '../../css/r/rtiz7ib1k.css';
import '../../css/w/wvc8ibboi.css';
import '../../css/m/m_s6vbc5r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="m2jz3fbvq"/><path class="rtiz7ib1k"/><path class="wvc8ibboi"/><path class="m_s6vbc5r"/></g>`,
		"fallback": "kubai-line:pizza",
	});
}

export default Component;
