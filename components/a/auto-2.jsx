import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/naa2k0b9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="naa2k0b9g"/>`,
		"fallback": "qingicon:auto-2",
	});
}

export default Component;
