import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jy2u6qbys.css';
import '../../css/b/b8j5tmyag.css';
import '../../css/r/rcc0qp0qk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jy2u6qbys"/><path class="b8j5tmyag"/><path class="rcc0qp0qk"/></g>`,
		"fallback": "kubai-line:arrows-from-axis-horizontal",
	});
}

export default Component;
