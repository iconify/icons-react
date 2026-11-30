import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hs1t7qbup.css';
import '../../css/c/cjaj5cc8s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="hs1t7qbup"/><path class="cjaj5cc8s"/></g>`,
		"fallback": "kubai-line:nail",
	});
}

export default Component;
