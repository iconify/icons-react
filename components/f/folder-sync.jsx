import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/z/z86-jdbfr.css';
import '../../css/c/c95rf_c-i.css';
import '../../css/e/ekp3bsbku.css';
import '../../css/n/nfcgs2bhi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow z86-jdbfr"/><path class="c95rf_c-i wm-shadow"/><path class="ekp3bsbku"/><path class="nfcgs2bhi"/></g>`,
		"fallback": "withicons-brutal:folder-sync",
	});
}

export default Component;
