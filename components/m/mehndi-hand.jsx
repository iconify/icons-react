import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fxpay4bqw.css';
import '../../css/k/kr1oxxbws.css';
import '../../css/q/qc1hcsf0g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fxpay4bqw wm-k"/><path class="kr1oxxbws wm-a"/><circle class="qc1hcsf0g wm-a"/></g>`,
		"fallback": "withicons:mehndi-hand",
	});
}

export default Component;
