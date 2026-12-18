import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kq30lgttv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kq30lgttv"/>`,
		"fallback": "kubai-line:mountain",
	});
}

export default Component;
