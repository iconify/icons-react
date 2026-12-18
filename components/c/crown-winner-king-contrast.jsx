import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ygzg-r4zz.css';
import '../../css/u/uz50y2bke.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ygzg-r4zz"/><path class="uz50y2bke"/>`,
		"fallback": "pikaicons:crown-winner-king-contrast",
	});
}

export default Component;
