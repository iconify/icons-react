import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/ab56bfhtb.css';
import '../../css/r/r_tu16b1g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ab56bfhtb"/><path class="r_tu16b1g"/></g>`,
		"fallback": "kubai-line:undo",
	});
}

export default Component;
