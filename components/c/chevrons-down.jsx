import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/huz2bhbdo.css';
import '../../css/k/kk1zuqeib.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="huz2bhbdo"/><path class="kk1zuqeib"/></g>`,
		"fallback": "kubai-line:chevrons-down",
	});
}

export default Component;
