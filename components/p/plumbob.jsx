import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h-mm8ovid.css';
import '../../css/g/gv8k8zbgg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="h-mm8ovid wm-k"/><path class="gv8k8zbgg wm-k"/></g>`,
		"fallback": "withicons:plumbob",
	});
}

export default Component;
