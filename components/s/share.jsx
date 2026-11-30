import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tp0rjx8rw.css';
import '../../css/h/ha4849b9o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tp0rjx8rw"/><path class="ha4849b9o"/></g>`,
		"fallback": "kubai-line:share",
	});
}

export default Component;
