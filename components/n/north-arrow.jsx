import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gn7yckb2n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gn7yckb2n"/>`,
		"fallback": "nodo:north-arrow",
	});
}

export default Component;
