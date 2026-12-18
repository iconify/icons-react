import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bk6s3g_0u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bk6s3g_0u"/>`,
		"fallback": "nodo:hex-key",
	});
}

export default Component;
