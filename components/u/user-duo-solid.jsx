import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rb5wa7blz.css';
import '../../css/b/bjc63sbbc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rb5wa7blz"/><path class="bjc63sbbc"/>`,
		"fallback": "pikaicons:user-duo-solid",
	});
}

export default Component;
