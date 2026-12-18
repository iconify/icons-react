import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sce-vo_8y.css';
import '../../css/e/edhvrsbcj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sce-vo_8y"/><path class="edhvrsbcj"/>`,
		"fallback": "pikaicons:framer-contrast",
	});
}

export default Component;
