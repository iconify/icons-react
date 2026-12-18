import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b9jai66rx.css';
import '../../css/k/kl6y_kani.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b9jai66rx"/><path class="kl6y_kani"/>`,
		"fallback": "pikaicons:arrow-up-duo-stroke",
	});
}

export default Component;
