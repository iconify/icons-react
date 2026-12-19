import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/asfu9pbos.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="asfu9pbos"/>`,
		"fallback": "qingicon:circles-around-connect",
	});
}

export default Component;
