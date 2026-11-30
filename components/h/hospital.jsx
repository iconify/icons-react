import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yrwv_wboc.css';
import '../../css/a/asiyx6b6t.css';
import '../../css/q/qbcpvgbkc.css';
import '../../css/q/qrfnzkben.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yrwv_wboc"/><path class="asiyx6b6t"/><path class="qbcpvgbkc"/><path class="qrfnzkben"/></g>`,
		"fallback": "kubai-line:hospital",
	});
}

export default Component;
