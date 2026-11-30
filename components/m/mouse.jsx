import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gixweq-7y.css';
import '../../css/t/t-5sxxbsd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gixweq-7y"/><path class="t-5sxxbsd"/></g>`,
		"fallback": "kubai-line:mouse",
	});
}

export default Component;
