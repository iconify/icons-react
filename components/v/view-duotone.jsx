import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xucbqc1sy.css';
import '../../css/w/wwg80xr7z.css';
import '../../css/e/e9mpo0bmd.css';
import '../../css/c/cxjf4bc6z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xucbqc1sy"/><path class="wwg80xr7z"/><path class="e9mpo0bmd"/><path class="cxjf4bc6z"/><path class="xucbqc1sy"/></g>`,
		"fallback": "kineticons:view-duotone",
	});
}

export default Component;
