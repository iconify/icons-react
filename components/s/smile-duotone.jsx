import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n1xnc4fyw.css';
import '../../css/l/l0qc2pb3c.css';
import '../../css/x/xdyt4kb2n.css';
import '../../css/g/gn82babsb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n1xnc4fyw"/><path class="l0qc2pb3c"/><path class="xdyt4kb2n"/><path class="gn82babsb"/><path class="n1xnc4fyw"/></g>`,
		"fallback": "kineticons:smile-duotone",
	});
}

export default Component;
