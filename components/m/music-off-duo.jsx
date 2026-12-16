import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d0va1t33w.css';
import '../../css/q/qr4ochb5c.css';
import '../../css/i/i4l-9hfqk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="d0va1t33w"/><path class="qr4ochb5c wm-s"/><path class="i4l-9hfqk"/></g>`,
		"fallback": "withicons:music-off-duo",
	});
}

export default Component;
