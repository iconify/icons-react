import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/utma7hbgp.css';
import '../../css/p/phi6vx91a.css';
import '../../css/q/qp9ekcbus.css';
import '../../css/o/ok8bo3z2a.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="utma7hbgp"/><path class="phi6vx91a"/><path class="qp9ekcbus"/><path class="ok8bo3z2a"/></g>`,
		"fallback": "kubai-duotone:kanban",
	});
}

export default Component;
