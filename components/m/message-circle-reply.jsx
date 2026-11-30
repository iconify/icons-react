import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/azrv1946u.css';
import '../../css/c/ctn590bap.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="azrv1946u"/><path class="ctn590bap"/></g>`,
		"fallback": "kubai-line:message-circle-reply",
	});
}

export default Component;
