import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/etspeac7a.css';
import '../../css/r/rr-rg2m7r.css';
import '../../css/d/dj60qxbop.css';
import '../../css/m/mvxi0cuic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="etspeac7a"/><path class="rr-rg2m7r"/><path class="dj60qxbop"/><path class="mvxi0cuic"/></g>`,
		"fallback": "kubai-line:gift-bag",
	});
}

export default Component;
