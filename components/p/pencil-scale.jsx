import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a-wzz9-bw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a-wzz9-bw"/>`,
		"fallback": "pikaicons:pencil-scale",
	});
}

export default Component;
