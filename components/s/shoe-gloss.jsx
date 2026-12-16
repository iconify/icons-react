import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qedyv2brh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qedyv2brh"/>`,
		"fallback": "withicons:shoe-gloss",
	});
}

export default Component;
