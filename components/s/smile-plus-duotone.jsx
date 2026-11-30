import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nkr9x99rd.css';
import '../../css/x/xrqdyybzr.css';
import '../../css/l/l0qc2pb3c.css';
import '../../css/l/lb-aoir-c.css';
import '../../css/x/xdyt4kb2n.css';
import '../../css/p/p8wmj2bct.css';
import '../../css/g/gn82babsb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="nkr9x99rd"/><path class="xrqdyybzr"/><path class="l0qc2pb3c"/><path class="lb-aoir-c"/><path class="xdyt4kb2n"/><path class="p8wmj2bct"/><path class="gn82babsb"/></g>`,
		"fallback": "kineticons:smile-plus-duotone",
	});
}

export default Component;
