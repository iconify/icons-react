import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/heswl2b3t.css';
import '../../css/k/ktu3cgbos.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="heswl2b3t"/><path clip-rule="evenodd" class="ktu3cgbos"/>`,
		"fallback": "pikaicons:car-front-view-duo-solid",
	});
}

export default Component;
