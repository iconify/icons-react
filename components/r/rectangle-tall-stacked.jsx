import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ogjwe8bpc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ogjwe8bpc"/>`,
		"fallback": "qingicon:rectangle-tall-stacked",
	});
}

export default Component;
