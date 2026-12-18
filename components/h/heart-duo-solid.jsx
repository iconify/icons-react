import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pbx0h37xz.css';
import '../../css/l/lrfa1f20d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="pbx0h37xz"/><path class="lrfa1f20d"/>`,
		"fallback": "pikaicons:heart-duo-solid",
	});
}

export default Component;
