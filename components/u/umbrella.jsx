import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yokfscr_a.css';
import '../../css/t/t_uzhbymo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yokfscr_a"/><path class="t_uzhbymo"/></g>`,
		"fallback": "kubai-line:umbrella",
	});
}

export default Component;
