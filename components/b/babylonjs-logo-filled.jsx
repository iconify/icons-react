import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o4sm2w56n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o4sm2w56n"/>`,
		"fallback": "kineticons:babylonjs-logo-filled",
	});
}

export default Component;
