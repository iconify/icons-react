import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xd2cijbkd.css';
import '../../css/k/kvzjyl99b.css';
import '../../css/y/ykju4cb0q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xd2cijbkd"/><path class="kvzjyl99b"/><path class="ykju4cb0q"/></g>`,
		"fallback": "kubai-line:ointment",
	});
}

export default Component;
