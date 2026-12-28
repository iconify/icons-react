import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qxtj3vbmk.css';
import '../../css/h/hrhwjtbbg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qxtj3vbmk"/><path class="hrhwjtbbg"/></g>`,
		"fallback": "vadivam:package-2",
	});
}

export default Component;
