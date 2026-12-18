import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k3c2-zbjm.css';
import '../../css/o/obbr50d7z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k3c2-zbjm"/><path class="obbr50d7z"/>`,
		"fallback": "pikaicons:check-tick-circle-broken-duo-solid",
	});
}

export default Component;
