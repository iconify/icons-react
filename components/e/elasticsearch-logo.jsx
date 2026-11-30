import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t12dm92uu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t12dm92uu"/>`,
		"fallback": "kineticons:elasticsearch-logo",
	});
}

export default Component;
