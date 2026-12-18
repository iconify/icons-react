import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/luaxaibsf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="luaxaibsf"/>`,
		"fallback": "pikaicons:check-tick-circle-solid",
	});
}

export default Component;
