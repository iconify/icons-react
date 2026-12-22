import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/ttp6onf0e.css';
import '../../css/a/am7p8eh_i.css';
import '../../css/z/zt-nbtb4u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ttp6onf0e"/><path class="am7p8eh_i"/><path class="zt-nbtb4u"/></g>`,
		"fallback": "kubai-line:chart-donut",
	});
}

export default Component;
