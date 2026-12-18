import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/awre8dbwq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="awre8dbwq"/>`,
		"fallback": "nodo:bell-edit",
	});
}

export default Component;
