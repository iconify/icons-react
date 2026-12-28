import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k6ujtcb-e.css';
import '../../css/u/u9q0h2cje.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="k6ujtcb-e"/><path class="u9q0h2cje"/></g>`,
		"fallback": "vadivam:flask-round",
	});
}

export default Component;
