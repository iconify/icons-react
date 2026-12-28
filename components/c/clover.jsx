import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n8uh67muq.css';
import '../../css/w/wo71ybcwl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="n8uh67muq"/><path class="wo71ybcwl"/></g>`,
		"fallback": "vadivam:clover",
	});
}

export default Component;
