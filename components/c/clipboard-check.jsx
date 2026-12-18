import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eiw3d7b3n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eiw3d7b3n"/>`,
		"fallback": "pikaicons:clipboard-check",
	});
}

export default Component;
