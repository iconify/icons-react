import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/t3j49bcfq.css';
import '../../css/k/k8_-1abwd.css';
import '../../css/f/f5c5ogz9s.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="t3j49bcfq"/><path class="k8_-1abwd"/><path class="f5c5ogz9s"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:network-ai",
	});
}

export default Component;
