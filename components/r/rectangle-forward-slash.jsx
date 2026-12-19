import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cah7i9bhk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cah7i9bhk"/>`,
		"fallback": "qingicon:rectangle-forward-slash",
	});
}

export default Component;
