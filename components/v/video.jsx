import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wmnfgic5h.css';
import '../../css/s/s-qzqw-bn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wmnfgic5h"/><path class="s-qzqw-bn"/></g>`,
		"fallback": "kubai-line:video",
	});
}

export default Component;
