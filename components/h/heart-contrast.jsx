import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/veh-ltdru.css';
import '../../css/a/a4es7rbsl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="veh-ltdru"/><path class="a4es7rbsl"/>`,
		"fallback": "pikaicons:heart-contrast",
	});
}

export default Component;
