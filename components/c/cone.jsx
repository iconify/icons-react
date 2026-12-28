import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vs28wimwn.css';
import '../../css/p/p1gsexb0s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="vs28wimwn"/><path class="p1gsexb0s"/></g>`,
		"fallback": "vadivam:cone",
	});
}

export default Component;
