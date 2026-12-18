import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v0aicgbdr.css';
import '../../css/f/f77y7if9l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v0aicgbdr"/><path class="f77y7if9l"/>`,
		"fallback": "pikaicons:upload-up-duo-stroke",
	});
}

export default Component;
