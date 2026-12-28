import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/bqjbxkgec.css';
import '../../css/s/s-xpyac_b.css';
import '../../css/q/qevl8qonv.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="bqjbxkgec"/><path class="s-xpyac_b"/><path class="qevl8qonv"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:database-ai",
	});
}

export default Component;
