import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sdzq0tbck.css';
import '../../css/m/mgmurtr_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sdzq0tbck"/><path class="mgmurtr_e"/></g>`,
		"fallback": "kubai-line:letters",
	});
}

export default Component;
