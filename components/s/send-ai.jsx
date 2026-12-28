import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tw0_0bc5c.css';
import '../../css/g/g2d8qgbfz.css';
import '../../css/n/nbcanpqmy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tw0_0bc5c"/><path class="g2d8qgbfz"/><path class="nbcanpqmy"/></g>`,
		"fallback": "kubai-line:send-ai",
	});
}

export default Component;
