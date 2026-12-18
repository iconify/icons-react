import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wm59drl3j.css';
import '../../css/l/li5mo_b1s.css';
import '../../css/c/c31g7hpmu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wm59drl3j"/><path class="li5mo_b1s"/><path class="c31g7hpmu"/>`,
		"fallback": "pikaicons:medicine-pill-capsule-duo-solid",
	});
}

export default Component;
