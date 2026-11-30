import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lctmss1sy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lctmss1sy"/>`,
		"fallback": "kineticons:statamic-logo-filled",
	});
}

export default Component;
