import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/ci958qv5r.css';
import '../../css/k/k72qlvode.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ci958qv5r"/><path class="k72qlvode"/>`,
		"fallback": "pikaicons:dribbble-duo-solid",
	});
}

export default Component;
