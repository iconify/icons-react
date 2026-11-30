import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mgxflrb5y.css';
import '../../css/m/me-c-actc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mgxflrb5y"/><path class="me-c-actc"/></g>`,
		"fallback": "kubai-line:floor-lamp",
	});
}

export default Component;
