import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o6c8hhb7l.css';
import '../../css/u/ukbmkwb7s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="o6c8hhb7l"/><path class="ukbmkwb7s"/></g>`,
		"fallback": "vadivam:candy",
	});
}

export default Component;
