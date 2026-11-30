import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ywfa-8bzf.css';
import '../../css/k/k6aaedqcg.css';
import '../../css/l/l2_ssmb5y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ywfa-8bzf"/><path class="k6aaedqcg"/><path class="l2_ssmb5y"/></g>`,
		"fallback": "kubai-line:panel-top-close",
	});
}

export default Component;
