import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nvg121b4e.css';
import '../../css/v/vj3k5ibor.css';
import '../../css/d/dygl0op_e.css';
import '../../css/r/r-fd_tbcc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nvg121b4e"/><path class="vj3k5ibor"/><path class="dygl0op_e"/><path class="r-fd_tbcc"/></g>`,
		"fallback": "kubai-line:file-text",
	});
}

export default Component;
