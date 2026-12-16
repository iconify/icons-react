import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h-bozac-i.css';
import '../../css/q/qr4ochb5c.css';
import '../../css/i/ihk16bb8f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="h-bozac-i"/><path class="qr4ochb5c wm-s"/><path class="ihk16bb8f"/></g>`,
		"fallback": "withicons:droplet-off-duo",
	});
}

export default Component;
