import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nfxo9q3qm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nfxo9q3qm"/>`,
		"fallback": "fmicon:maximize-4-bold",
	});
}

export default Component;
