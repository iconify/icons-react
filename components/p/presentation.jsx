import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/owfwbsbzp.css';
import '../../css/r/rkva6iobt.css';
import '../../css/o/oafhkz0ay.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="owfwbsbzp"/><path class="rkva6iobt"/><path class="oafhkz0ay"/></g>`,
		"fallback": "kubai-line:presentation",
	});
}

export default Component;
