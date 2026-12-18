import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bobfxtmja.css';
import '../../css/o/ohrkblbnh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bobfxtmja"/><path clip-rule="evenodd" class="ohrkblbnh"/>`,
		"fallback": "pikaicons:eye-on-duo-solid",
	});
}

export default Component;
