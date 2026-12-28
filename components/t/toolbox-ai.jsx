import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q13nh9biq.css';
import '../../css/e/e49z19bre.css';
import '../../css/t/tpy5cdcvi.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="q13nh9biq"/><path class="e49z19bre"/><path class="tpy5cdcvi"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:toolbox-ai",
	});
}

export default Component;
