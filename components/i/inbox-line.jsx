import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wj_h0s3-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wj_h0s3-o"/>`,
		"fallback": "qingicon:inbox-line",
	});
}

export default Component;
