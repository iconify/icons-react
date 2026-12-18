import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r6_ja7bix.css';
import '../../css/f/fnf0edcfb.css';
import '../../css/v/v96uyobgp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r6_ja7bix"/><path class="fnf0edcfb"/><path class="v96uyobgp"/>`,
		"fallback": "pikaicons:three-dots-menu-horizontal",
	});
}

export default Component;
