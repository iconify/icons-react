import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wz5b7xbug.css';
import '../../css/s/s-xpyac_b.css';
import '../../css/l/l3nu0jxqr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wz5b7xbug"/><path class="s-xpyac_b"/><path class="l3nu0jxqr"/></g>`,
		"fallback": "kubai-line:database",
	});
}

export default Component;
