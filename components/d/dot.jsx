import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o17as3buo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<circle class="o17as3buo"/>`,
		"fallback": "nodo:dot",
	});
}

export default Component;
