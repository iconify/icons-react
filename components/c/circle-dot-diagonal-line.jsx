import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wdshwk96k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wdshwk96k"/>`,
		"fallback": "qingicon:circle-dot-diagonal-line",
	});
}

export default Component;
