import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q2i84qv2i.css';
import '../../css/t/tk1fup_xs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q2i84qv2i"/><path class="tk1fup_xs"/>`,
		"fallback": "pikaicons:refresh-duo-stroke",
	});
}

export default Component;
