import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rrempabjq.css';
import '../../css/g/gua2clgum.css';
import '../../css/x/x53hwxb6b.css';
import '../../css/q/qr1e3-zol.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="rrempabjq"/><path class="gua2clgum"/><path class="x53hwxb6b"/><path class="qr1e3-zol"/></g>`,
		"fallback": "kubai-line:cloud-sleet",
	});
}

export default Component;
