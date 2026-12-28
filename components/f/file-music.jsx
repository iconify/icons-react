import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y4iq0nbgu.css';
import '../../css/s/scy6okbng.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y4iq0nbgu"/><path class="scy6okbng"/></g>`,
		"fallback": "vadivam:file-music",
	});
}

export default Component;
