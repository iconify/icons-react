import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k3c2-zbjm.css';
import '../../css/y/ycuvc3x1w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k3c2-zbjm"/><path clip-rule="evenodd" class="ycuvc3x1w"/>`,
		"fallback": "pikaicons:play-circle-duo-solid",
	});
}

export default Component;
