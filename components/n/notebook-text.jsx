import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tho3qmv7w.css';
import '../../css/m/m1hjpnbmu.css';
import '../../css/k/k9cxcyg8n.css';
import '../../css/j/j-s3-7b0b.css';
import '../../css/e/ey0ldhi8v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tho3qmv7w"/><path class="m1hjpnbmu"/><path class="k9cxcyg8n"/><path class="j-s3-7b0b"/><path class="ey0ldhi8v"/></g>`,
		"fallback": "kubai-line:notebook-text",
	});
}

export default Component;
