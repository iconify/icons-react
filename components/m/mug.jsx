import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nqea37beh.css';
import '../../css/w/wnnanfboh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nqea37beh"/><path class="wnnanfboh"/></g>`,
		"fallback": "kubai-line:mug",
	});
}

export default Component;
