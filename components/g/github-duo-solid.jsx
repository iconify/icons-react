import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qu40oq-fn.css';
import '../../css/i/iqdelubee.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qu40oq-fn"/><path class="iqdelubee"/>`,
		"fallback": "pikaicons:github-duo-solid",
	});
}

export default Component;
