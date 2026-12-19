import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nasyp_hzw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nasyp_hzw"/>`,
		"fallback": "qingicon:shield-close",
	});
}

export default Component;
