import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qezp5bcsd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qezp5bcsd"/>`,
		"fallback": "qingicon:folder-lock",
	});
}

export default Component;
