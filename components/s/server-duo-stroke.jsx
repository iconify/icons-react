import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kl0swwbld.css';
import '../../css/t/tvjls2c7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kl0swwbld"/><path class="tvjls2c7g"/>`,
		"fallback": "pikaicons:server-duo-stroke",
	});
}

export default Component;
