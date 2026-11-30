import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k-x7x00ms.css';
import '../../css/n/n3smr3xlh.css';
import '../../css/s/sezzt4zyi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="k-x7x00ms"/><path class="n3smr3xlh"/><path class="sezzt4zyi"/></g>`,
		"fallback": "kubai-line:bed",
	});
}

export default Component;
