import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wewyptbgv.css';
import '../../css/y/ye6_nfv-f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wewyptbgv"/><path class="ye6_nfv-f"/></g>`,
		"fallback": "kubai-line:chef-hat",
	});
}

export default Component;
