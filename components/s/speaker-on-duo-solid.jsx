import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eg80qenbc.css';
import '../../css/d/djecmpo_r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eg80qenbc"/><path class="djecmpo_r"/>`,
		"fallback": "pikaicons:speaker-on-duo-solid",
	});
}

export default Component;
