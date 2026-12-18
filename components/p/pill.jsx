import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cdt_ducgs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cdt_ducgs"/>`,
		"fallback": "nodo:pill",
	});
}

export default Component;
