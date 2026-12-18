import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/iy_s_j3qp.css';
import '../../css/w/wt-2011-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="iy_s_j3qp"/><path class="wt-2011-o"/>`,
		"fallback": "pikaicons:home-contrast",
	});
}

export default Component;
