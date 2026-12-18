import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/p2hk753ks.css';
import '../../css/j/jkqxz-cxp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="p2hk753ks"/><path class="jkqxz-cxp"/>`,
		"fallback": "pikaicons:database-contrast",
	});
}

export default Component;
