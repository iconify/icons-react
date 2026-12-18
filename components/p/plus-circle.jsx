import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hzlaw0b_b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hzlaw0b_b"/>`,
		"fallback": "pikaicons:plus-circle",
	});
}

export default Component;
