import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q00-lbcto.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q00-lbcto"/>`,
		"fallback": "qingicon:clipboard-time",
	});
}

export default Component;
