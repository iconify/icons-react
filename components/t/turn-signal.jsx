import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lxqj_gb_i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lxqj_gb_i"/>`,
		"fallback": "nodo:turn-signal",
	});
}

export default Component;
