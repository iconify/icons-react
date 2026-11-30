import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kqpgdlldj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kqpgdlldj"/>`,
		"fallback": "kineticons:icons8-logo",
	});
}

export default Component;
