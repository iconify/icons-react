import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nvab52wos.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nvab52wos"/>`,
		"fallback": "nodo:skewer",
	});
}

export default Component;
