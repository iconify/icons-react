import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wmxq3sgcy.css';
import '../../css/y/yosp0gbcx.css';
import '../../css/b/b64i9s9ot.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wmxq3sgcy"/><path class="yosp0gbcx"/><path class="b64i9s9ot"/></g>`,
		"fallback": "kubai-line:letter-spacing",
	});
}

export default Component;
