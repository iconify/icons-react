import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h_kxqdbqt.css';
import '../../css/r/ryfdnbbri.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="h_kxqdbqt"/><path class="ryfdnbbri"/></g>`,
		"fallback": "kubai-line:arrow-up-from-line",
	});
}

export default Component;
