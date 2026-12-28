import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xaj2202yz.css';
import '../../css/m/mohv22f4a.css';
import '../../css/f/fvd6inbjc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xaj2202yz"/><path class="mohv22f4a"/><path class="fvd6inbjc"/></g>`,
		"fallback": "kubai-line:thumbs-up-ai",
	});
}

export default Component;
