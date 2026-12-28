import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yvtc7picq.css';
import '../../css/k/kuq1dacqt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yvtc7picq"/><path class="kuq1dacqt"/></g>`,
		"fallback": "vadivam:siren",
	});
}

export default Component;
