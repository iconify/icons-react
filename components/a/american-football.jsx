import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rdi4pi8jo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rdi4pi8jo"/>`,
		"fallback": "nodo:american-football",
	});
}

export default Component;
