import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/ibznjt6ts.css';
import '../../css/v/vj3k5ibor.css';
import '../../css/d/dygl0op_e.css';
import '../../css/m/muj6r6b8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ibznjt6ts"/><path class="vj3k5ibor"/><path class="dygl0op_e"/><path class="muj6r6b8x"/></g>`,
		"fallback": "kubai-line:file-check",
	});
}

export default Component;
