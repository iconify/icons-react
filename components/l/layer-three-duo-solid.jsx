import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uuyz62ccv.css';
import '../../css/b/b0l5yx2ie.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uuyz62ccv"/><path class="b0l5yx2ie"/>`,
		"fallback": "pikaicons:layer-three-duo-solid",
	});
}

export default Component;
