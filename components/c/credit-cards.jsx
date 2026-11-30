import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gvkrzeb2o.css';
import '../../css/k/kvtstb_yw.css';
import '../../css/d/dv-rcfbtc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gvkrzeb2o"/><path class="kvtstb_yw"/><path class="dv-rcfbtc"/></g>`,
		"fallback": "kubai-line:credit-cards",
	});
}

export default Component;
