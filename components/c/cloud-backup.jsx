import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/g81x6jest.css';
import '../../css/b/b-3ej8zuf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="g81x6jest"/><path class="b-3ej8zuf"/></g>`,
		"fallback": "kubai-line:cloud-backup",
	});
}

export default Component;
