import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ywfa-8bzf.css';
import '../../css/k/k6aaedqcg.css';
import '../../css/i/icu8s--qx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ywfa-8bzf"/><path class="k6aaedqcg"/><path class="icu8s--qx"/></g>`,
		"fallback": "kubai-line:panel-top-open",
	});
}

export default Component;
