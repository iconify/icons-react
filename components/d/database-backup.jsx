import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rlqr_dbgh.css';
import '../../css/p/prvlwxb1x.css';
import '../../css/q/qoshssb4p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rlqr_dbgh"/><path class="prvlwxb1x"/><path class="qoshssb4p"/></g>`,
		"fallback": "vadivam:database-backup",
	});
}

export default Component;
