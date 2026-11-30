import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nhk0b1b0w.css';
import '../../css/r/r3b5wp77r.css';
import '../../css/u/ugn1brfce.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nhk0b1b0w"/><path class="r3b5wp77r"/><path class="ugn1brfce"/></g>`,
		"fallback": "kubai-line:fold-horizontal",
	});
}

export default Component;
