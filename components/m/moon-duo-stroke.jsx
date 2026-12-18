import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g_0vzzbgn.css';
import '../../css/b/bdi2zxn-x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g_0vzzbgn"/><path class="bdi2zxn-x"/>`,
		"fallback": "pikaicons:moon-duo-stroke",
	});
}

export default Component;
