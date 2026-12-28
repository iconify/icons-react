import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sby0e-b3a.css';
import '../../css/u/u8zw44bku.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sby0e-b3a"/><path class="u8zw44bku"/></g>`,
		"fallback": "kubai-line:shield-x",
	});
}

export default Component;
