import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/ogts9i2ef.css';
import '../../css/e/eai_3ebwz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ogts9i2ef"/><path class="eai_3ebwz"/></g>`,
		"fallback": "kubai-line:phone-log",
	});
}

export default Component;
