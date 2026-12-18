import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a77_92b_h.css';
import '../../css/l/lblthjb5j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a77_92b_h"/><path class="lblthjb5j"/>`,
		"fallback": "pikaicons:volume-two-duo-solid",
	});
}

export default Component;
