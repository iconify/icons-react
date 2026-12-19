import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k9u275y3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k9u275y3v"/>`,
		"fallback": "qingicon:square-arrow-out-up-left-s",
	});
}

export default Component;
