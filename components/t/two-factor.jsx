import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kzougbc2l.css';
import '../../css/z/zl0oazbxm.css';
import '../../css/a/ar4uzraji.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="kzougbc2l"/><path class="zl0oazbxm"/><path class="ar4uzraji"/></g>`,
		"fallback": "kubai-line:two-factor",
	});
}

export default Component;
