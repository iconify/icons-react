import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pmf0ucbfh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pmf0ucbfh"/>`,
		"fallback": "kineticons:keycloak-logo-filled",
	});
}

export default Component;
