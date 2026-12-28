import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/ouv7dlb_l.css';
import '../../css/e/eo_-tuyre.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ouv7dlb_l"/><path class="eo_-tuyre"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:map-pin-ai",
	});
}

export default Component;
