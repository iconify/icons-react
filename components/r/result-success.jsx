import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uykx_cbhg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uykx_cbhg"/>`,
		"fallback": "qingicon:result-success",
	});
}

export default Component;
