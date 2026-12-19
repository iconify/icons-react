import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/poic6eqga.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="poic6eqga"/>`,
		"fallback": "qingicon:operation-group",
	});
}

export default Component;
