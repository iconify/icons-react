import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lcib_dojf.css';
import '../../css/d/d11k3yqae.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lcib_dojf"/><path class="d11k3yqae"/>`,
		"fallback": "pikaicons:thumb-reaction-dislike-duo-solid",
	});
}

export default Component;
