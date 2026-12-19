import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kxh6s3bzo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kxh6s3bzo"/>`,
		"fallback": "qingicon:airpod-case-open",
	});
}

export default Component;
