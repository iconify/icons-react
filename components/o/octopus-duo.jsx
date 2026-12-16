import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l18oc-bbt.css';
import '../../css/k/kovilfgma.css';
import '../../css/f/fjd5_lbpf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l18oc-bbt wm-k"/><path class="kovilfgma wm-k"/><path class="fjd5_lbpf wm-a"/></g>`,
		"fallback": "withicons:octopus-duo",
	});
}

export default Component;
