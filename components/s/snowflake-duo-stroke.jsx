import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/skrh55bab.css';
import '../../css/w/wwll47b6k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="skrh55bab"/><path class="wwll47b6k"/>`,
		"fallback": "pikaicons:snowflake-duo-stroke",
	});
}

export default Component;
