import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cfh2k6bnq.css';
import '../../css/v/vmln8oign.css';
import '../../css/h/hg7a6w9bn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cfh2k6bnq"/><path class="vmln8oign"/><path class="hg7a6w9bn"/></g>`,
		"fallback": "kubai-line:sheet",
	});
}

export default Component;
