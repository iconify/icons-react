import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tthpocfrn.css';
import '../../css/e/ex9hcbb1d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tthpocfrn"/><path class="ex9hcbb1d"/>`,
		"fallback": "pikaicons:linkedin-duo-stroke",
	});
}

export default Component;
