import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/whr7qnb5f.css';
import '../../css/t/t11gdq5iw.css';
import '../../css/c/c8x18gbmy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="whr7qnb5f wm-k"/><path class="t11gdq5iw wm-k"/><path class="c8x18gbmy wm-k"/>`,
		"fallback": "withicons-bauhaus:heart-balloon",
	});
}

export default Component;
