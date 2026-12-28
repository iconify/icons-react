import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dk6qruy8y.css';
import '../../css/n/n43oecbjp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dk6qruy8y"/><path class="n43oecbjp"/></g>`,
		"fallback": "vadivam:caravan",
	});
}

export default Component;
