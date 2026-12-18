import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rdbu4vbbq.css';
import '../../css/g/ge-2pc_zv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rdbu4vbbq"/><path class="ge-2pc_zv"/>`,
		"fallback": "pikaicons:gift-duo-stroke",
	});
}

export default Component;
