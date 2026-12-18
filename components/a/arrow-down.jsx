import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mmox2wb1g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mmox2wb1g"/>`,
		"fallback": "kubai-line:arrow-down",
	});
}

export default Component;
