import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/om1zzchev.css';
import '../../css/s/s9rpxkbeo.css';
import '../../css/x/xmk6d0tfd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="om1zzchev"/><path class="s9rpxkbeo"/><path class="xmk6d0tfd"/>`,
		"fallback": "pikaicons:user-love-heart-duo-stroke",
	});
}

export default Component;
