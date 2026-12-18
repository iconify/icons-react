import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mvmc1ubni.css';
import '../../css/e/evvnidbej.css';
import '../../css/b/bhanwkcks.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mvmc1ubni"/><path class="evvnidbej"/><path class="bhanwkcks"/></g>`,
		"fallback": "kubai-line:inbox-arrow-down",
	});
}

export default Component;
