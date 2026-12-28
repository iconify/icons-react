import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gpphdccmf.css';
import '../../css/e/e3-e7bc8g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gpphdccmf"/><path class="e3-e7bc8g"/></g>`,
		"fallback": "kubai-line:heading-5",
	});
}

export default Component;
