import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lylojebqt.css';
import '../../css/d/d1-50w2qf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="lylojebqt"/><path class="d1-50w2qf"/></g>`,
		"fallback": "kubai-line:crop",
	});
}

export default Component;
