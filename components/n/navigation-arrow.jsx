import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qy4pgrrvq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qy4pgrrvq"/>`,
		"fallback": "nodo:navigation-arrow",
	});
}

export default Component;
