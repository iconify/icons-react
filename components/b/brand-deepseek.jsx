import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vvv_0rjzb.css';
import '../../css/k/kr9dbwf0n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vvv_0rjzb"/><path class="kr9dbwf0n"/></g>`,
		"fallback": "tabler:brand-deepseek",
	});
}

export default Component;
