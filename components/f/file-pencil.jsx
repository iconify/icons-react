import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zh4ftcc0o.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zh4ftcc0o"/>`,
		"fallback": "pullo:file-pencil",
	});
}

export default Component;
