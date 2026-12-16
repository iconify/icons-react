import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g2ax4vbzb.css';
import '../../css/v/v0vtqsbkp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="g2ax4vbzb wm-k"/><path class="v0vtqsbkp wm-a"/></g>`,
		"fallback": "withicons:mithai-box",
	});
}

export default Component;
