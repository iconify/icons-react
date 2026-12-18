import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t3cgc3piv.css';
import '../../css/y/yareoqbos.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t3cgc3piv"/><path class="yareoqbos"/>`,
		"fallback": "pikaicons:sidebar-menu-contrast",
	});
}

export default Component;
