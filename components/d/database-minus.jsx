import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/llfq0kbcy.css';
import '../../css/s/s-xpyac_b.css';
import '../../css/l/l3nu0jxqr.css';
import '../../css/d/d79wdv-nn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="llfq0kbcy"/><path class="s-xpyac_b"/><path class="l3nu0jxqr"/><path class="d79wdv-nn"/></g>`,
		"fallback": "kubai-line:database-minus",
	});
}

export default Component;
