import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yo7ip70di.css';
import '../../css/u/uro87dbly.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yo7ip70di"/><path class="uro87dbly"/></g>`,
		"fallback": "kubai-line:scan-line",
	});
}

export default Component;
