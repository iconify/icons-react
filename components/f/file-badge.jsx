import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y52hdjbih.css';
import '../../css/g/gy5q6rbmc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y52hdjbih"/><path class="gy5q6rbmc"/></g>`,
		"fallback": "vadivam:file-badge",
	});
}

export default Component;
