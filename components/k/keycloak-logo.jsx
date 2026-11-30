import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ohz0j5bwm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ohz0j5bwm"/>`,
		"fallback": "kineticons:keycloak-logo",
	});
}

export default Component;
