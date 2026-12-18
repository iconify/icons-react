import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rbqe4xb4p.css';
import '../../css/i/igmt3dtoc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rbqe4xb4p"/><path class="igmt3dtoc"/>`,
		"fallback": "pikaicons:award-medal-duo-solid",
	});
}

export default Component;
