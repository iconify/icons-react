import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/atkrmdy9c.css';
import '../../css/e/er1moabif.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="atkrmdy9c"/><path class="er1moabif"/>`,
		"fallback": "pikaicons:log-out-right-duo-stroke",
	});
}

export default Component;
