import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k8kfeqx8o.css';
import '../../css/e/ebooc3buu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k8kfeqx8o"/><path clip-rule="evenodd" class="ebooc3buu"/>`,
		"fallback": "pikaicons:home-duo-solid",
	});
}

export default Component;
