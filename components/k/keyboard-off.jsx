import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q6s1srbar.css';
import '../../css/k/kr-6cpbhb.css';
import '../../css/q/qr4ochb5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="q6s1srbar"/><path class="kr-6cpbhb wm-a"/><path class="qr4ochb5c wm-s"/></g>`,
		"fallback": "withicons:keyboard-off",
	});
}

export default Component;
