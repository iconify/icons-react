import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w0x62nopr.css';
import '../../css/z/zj875dzzt.css';
import '../../css/g/gv2mnz4ky.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="w0x62nopr"/><path class="zj875dzzt"/><path class="gv2mnz4ky"/></g>`,
		"fallback": "kubai-line:rainbow",
	});
}

export default Component;
