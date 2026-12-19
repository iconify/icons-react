import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/enaby8bls.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="enaby8bls"/>`,
		"fallback": "qingicon:circle-couple",
	});
}

export default Component;
