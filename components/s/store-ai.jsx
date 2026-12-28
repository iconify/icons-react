import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v5jn52bwm.css';
import '../../css/s/smgbo3b1l.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="v5jn52bwm"/><path class="smgbo3b1l"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:store-ai",
	});
}

export default Component;
