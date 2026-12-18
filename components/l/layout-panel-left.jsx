import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xbjqi69je.css';
import '../../css/c/cfmbiizip.css';
import '../../css/j/jm_h0ybud.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xbjqi69je"/><path class="cfmbiizip"/><path class="jm_h0ybud"/></g>`,
		"fallback": "kubai-line:layout-panel-left",
	});
}

export default Component;
