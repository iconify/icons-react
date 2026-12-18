import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zv8znbbmz.css';
import '../../css/c/c3qa5ubae.css';
import '../../css/u/ugbxnlb7l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zv8znbbmz"/><path class="c3qa5ubae"/><path class="ugbxnlb7l"/></g>`,
		"fallback": "kubai-line:two-factor",
	});
}

export default Component;
