import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gsagx35ez.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gsagx35ez"/>`,
		"fallback": "qingicon:arrow-line-left-s",
	});
}

export default Component;
