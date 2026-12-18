import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z3rz3ob-h.css';
import '../../css/x/xtfbkkbsq.css';
import '../../css/b/b2r9re9kj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="z3rz3ob-h"/><path class="xtfbkkbsq"/><path class="b2r9re9kj"/></g>`,
		"fallback": "kubai-line:screen-share-off",
	});
}

export default Component;
