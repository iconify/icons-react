import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c8yhkebxx.css';
import '../../css/y/y_l275b7z.css';
import '../../css/k/kcdr9xbsb.css';
import '../../css/k/k20w11bco.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="c8yhkebxx"/><path class="y_l275b7z"/><path class="kcdr9xbsb"/><path class="k20w11bco"/></g>`,
		"fallback": "kubai-line:history",
	});
}

export default Component;
