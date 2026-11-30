import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pbok92bsq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pbok92bsq"/>`,
		"fallback": "kineticons:cypress-logo",
	});
}

export default Component;
