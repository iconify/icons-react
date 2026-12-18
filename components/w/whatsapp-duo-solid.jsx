import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l0gvh2bft.css';
import '../../css/c/cuipfccnq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l0gvh2bft"/><path class="cuipfccnq"/>`,
		"fallback": "pikaicons:whatsapp-duo-solid",
	});
}

export default Component;
