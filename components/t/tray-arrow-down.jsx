import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s4d-m98lm.css';
import '../../css/s/spene6buj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="s4d-m98lm"/><path class="spene6buj"/></g>`,
		"fallback": "tabler:tray-arrow-down",
	});
}

export default Component;
