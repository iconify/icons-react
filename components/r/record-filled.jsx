import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/ms-wgzb1t.css';
import '../../css/d/dl__uubfj.css';
import '../../css/o/o_13kdmbd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ms-wgzb1t"/><path class="dl__uubfj"/><path class="o_13kdmbd"/></g>`,
		"fallback": "kineticons:record-filled",
	});
}

export default Component;
