import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gdnb2bcxm.css';
import '../../css/j/joycg_5mi.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gdnb2bcxm"/><path class="joycg_5mi"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:plug-ai",
	});
}

export default Component;
