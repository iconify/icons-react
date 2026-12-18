import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cwo-9rhhi.css';
import '../../css/p/peugvslri.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cwo-9rhhi"/><path class="peugvslri"/>`,
		"fallback": "pikaicons:currency-sign-dollar-duo-stroke",
	});
}

export default Component;
