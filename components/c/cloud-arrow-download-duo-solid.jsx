import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w0coyybho.css';
import '../../css/w/wb9gh46nj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w0coyybho"/><path class="wb9gh46nj"/>`,
		"fallback": "pikaicons:cloud-arrow-download-duo-solid",
	});
}

export default Component;
