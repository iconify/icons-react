import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ymtafp3iz.css';
import '../../css/i/isovcnbjj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ymtafp3iz"/><path class="isovcnbjj"/></g>`,
		"fallback": "vadivam:truck-electric",
	});
}

export default Component;
