import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/alzbrsa8t.css';
import '../../css/i/iw-h9ix6j.css';
import '../../css/g/gck22xi3r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="alzbrsa8t"/><path class="iw-h9ix6j"/><path class="gck22xi3r"/>`,
		"fallback": "pikaicons:three-dots-menu-vertical",
	});
}

export default Component;
