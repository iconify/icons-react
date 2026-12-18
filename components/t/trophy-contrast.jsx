import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gq4hdwb6b.css';
import '../../css/m/m0ypgzbmq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gq4hdwb6b"/><path class="m0ypgzbmq"/>`,
		"fallback": "pikaicons:trophy-contrast",
	});
}

export default Component;
