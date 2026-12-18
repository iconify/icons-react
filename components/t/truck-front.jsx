import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gh73h7bzx.css';
import '../../css/s/skt9bfbag.css';
import '../../css/b/bv4wto8op.css';
import '../../css/n/nt7kk_b6d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="gh73h7bzx"/><path class="skt9bfbag"/><path class="bv4wto8op"/><path class="nt7kk_b6d"/></g>`,
		"fallback": "kubai-line:truck-front",
	});
}

export default Component;
