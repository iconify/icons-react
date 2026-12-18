import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/isofzsbvg.css';
import '../../css/j/jklh8gmqp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="isofzsbvg"/><path class="jklh8gmqp"/>`,
		"fallback": "pikaicons:multiple-cross-cancel-circle-contrast",
	});
}

export default Component;
