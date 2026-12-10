import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h5t_uvb7h.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h5t_uvb7h"/>`,
		"fallback": "pullo:shield-question-thin",
	});
}

export default Component;
