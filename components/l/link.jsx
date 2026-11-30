import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j8q7usucw.css';
import '../../css/h/hhas5yb7n.css';
import '../../css/d/dygl0op_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="j8q7usucw"/><path class="hhas5yb7n"/><path class="dygl0op_e"/></g>`,
		"fallback": "kubai-line:link",
	});
}

export default Component;
