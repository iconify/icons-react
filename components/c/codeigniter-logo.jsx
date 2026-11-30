import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/chhoy3bgr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="chhoy3bgr"/>`,
		"fallback": "kineticons:codeigniter-logo",
	});
}

export default Component;
