import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mam4a4gni.css';
import '../../css/p/pcdp9kbif.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mam4a4gni"/><path class="pcdp9kbif"/></g>`,
		"fallback": "kubai-line:flag",
	});
}

export default Component;
