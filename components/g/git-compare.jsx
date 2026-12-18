import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/j6hfk5uuv.css';
import '../../css/q/q2k1gbbop.css';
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
		"content": `<g class="nrj6p8qat"><path class="j6hfk5uuv"/><path class="q2k1gbbop"/><path class="kdn1bv0pe"/><path class="ro4ygg6ih"/></g>`,
		"fallback": "kubai-line:git-compare",
	});
}

export default Component;
