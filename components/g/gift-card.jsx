import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/a98a5_91a.css';
import '../../css/i/ixngpbbvm.css';
import '../../css/x/xdk9_oksp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="a98a5_91a"/><path class="ixngpbbvm"/><path class="xdk9_oksp"/></g>`,
		"fallback": "kubai-line:gift-card",
	});
}

export default Component;
