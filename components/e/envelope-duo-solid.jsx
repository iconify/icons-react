import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c5qoc23bg.css';
import '../../css/n/n_yckwbel.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c5qoc23bg"/><path class="n_yckwbel"/>`,
		"fallback": "pikaicons:envelope-duo-solid",
	});
}

export default Component;
