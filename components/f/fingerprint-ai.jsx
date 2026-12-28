import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/iweg9qb_v.css';
import '../../css/p/paqg-5o-y.css';
import '../../css/l/l3fq68bcg.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="iweg9qb_v"/><path class="paqg-5o-y"/><path class="l3fq68bcg"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:fingerprint-ai",
	});
}

export default Component;
