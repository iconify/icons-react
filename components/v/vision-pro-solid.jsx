import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g5w6v93pi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g5w6v93pi"/>`,
		"fallback": "pikaicons:vision-pro-solid",
	});
}

export default Component;
