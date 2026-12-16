import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yupv2wbov.css';
import '../../css/q/qr4ochb5c.css';
import '../../css/r/rlxe79bbc.css';
import '../../css/j/jm-o6kx0w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="yupv2wbov"/><path class="qr4ochb5c wm-s"/><path class="rlxe79bbc"/><path class="jm-o6kx0w wm-a"/></g>`,
		"fallback": "withicons:pencil-off-duo",
	});
}

export default Component;
