import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fd74x9zjf.css';
import '../../css/l/ldgcfsb0b.css';
import '../../css/f/f-6kkjbtw.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="fd74x9zjf"/><path class="ldgcfsb0b"/><path class="f-6kkjbtw"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:film-ai",
	});
}

export default Component;
