import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tk9z1gb9x.css';
import '../../css/f/fwitpsedy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tk9z1gb9x"/><path class="fwitpsedy"/></g>`,
		"fallback": "kubai-line:case-sensitive",
	});
}

export default Component;
