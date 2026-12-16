import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zls_c9mqq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zls_c9mqq"/>`,
		"fallback": "withicons:whistle-gloss",
	});
}

export default Component;
