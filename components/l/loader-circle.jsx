import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zev6dhjpf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zev6dhjpf"/>`,
		"fallback": "kubai-line:loader-circle",
	});
}

export default Component;
