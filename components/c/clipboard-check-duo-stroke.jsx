import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pdrem4yrp.css';
import '../../css/k/ktnic3b7d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pdrem4yrp"/><path class="ktnic3b7d"/>`,
		"fallback": "pikaicons:clipboard-check-duo-stroke",
	});
}

export default Component;
