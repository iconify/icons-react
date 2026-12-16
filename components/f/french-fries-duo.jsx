import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mu460-dgv.css';
import '../../css/o/oqj7czs9o.css';
import '../../css/m/m3bw9tbaa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mu460-dgv"/><path class="oqj7czs9o wm-a"/><path class="m3bw9tbaa"/></g>`,
		"fallback": "withicons:french-fries-duo",
	});
}

export default Component;
