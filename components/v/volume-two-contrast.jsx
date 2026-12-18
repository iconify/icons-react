import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r9bnohb6r.css';
import '../../css/k/klufqubgv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r9bnohb6r"/><path class="klufqubgv"/>`,
		"fallback": "pikaicons:volume-two-contrast",
	});
}

export default Component;
