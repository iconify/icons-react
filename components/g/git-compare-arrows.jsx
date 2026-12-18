import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z-hjlon0x.css';
import '../../css/y/y-adcqmry.css';
import '../../css/k/kdn1bv0pe.css';
import '../../css/r/ro4ygg6ih.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="z-hjlon0x"/><path class="y-adcqmry"/><path class="kdn1bv0pe"/><path class="ro4ygg6ih"/></g>`,
		"fallback": "kubai-line:git-compare-arrows",
	});
}

export default Component;
