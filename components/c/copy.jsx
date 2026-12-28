import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xcw3yk-ju.css';
import '../../css/l/lpep-13yd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xcw3yk-ju"/><path class="lpep-13yd"/></g>`,
		"fallback": "vadivam:copy",
	});
}

export default Component;
