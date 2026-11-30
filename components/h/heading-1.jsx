import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tyadfibhg.css';
import '../../css/o/or95pvffp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tyadfibhg"/><path class="or95pvffp"/></g>`,
		"fallback": "kubai-line:heading-1",
	});
}

export default Component;
