import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/ms_pem66l.css';
import '../../css/y/yisdr-bxs.css';
import '../../css/r/r7qn4m08c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ms_pem66l"/><path class="yisdr-bxs"/><path class="r7qn4m08c"/></g>`,
		"fallback": "kubai-line:database",
	});
}

export default Component;
