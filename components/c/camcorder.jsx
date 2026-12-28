import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sa1fxhg9h.css';
import '../../css/k/k6od0vshj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sa1fxhg9h"/><path class="k6od0vshj"/></g>`,
		"fallback": "vadivam:camcorder",
	});
}

export default Component;
