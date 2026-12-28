import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pkrd24bzf.css';
import '../../css/i/iy8vxobwn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pkrd24bzf"/><path class="iy8vxobwn"/></g>`,
		"fallback": "kubai-line:location-arrow",
	});
}

export default Component;
