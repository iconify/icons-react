import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/ldb6oxbqi.css';
import '../../css/r/rhb7_uoxt.css';
import '../../css/x/x8pnzc1_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ldb6oxbqi"/><path class="rhb7_uoxt"/><path class="x8pnzc1_v"/></g>`,
		"fallback": "kubai-line:airplay-audio",
	});
}

export default Component;
