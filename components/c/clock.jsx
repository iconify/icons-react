import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n9cn84zpn.css';
import '../../css/v/vtljtablb.css';
import '../../css/n/n8np2jvur.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n9cn84zpn"/><path class="vtljtablb"/><path class="n8np2jvur"/></g>`,
		"fallback": "kubai-line:clock",
	});
}

export default Component;
