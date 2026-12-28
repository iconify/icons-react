import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/ce_vt4bzx.css';
import '../../css/y/ylv8n8b8s.css';
import '../../css/m/me0wbo9yd.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ce_vt4bzx"/><path class="ylv8n8b8s"/><path class="me0wbo9yd"/>`,
		"fallback": "flag:ee-1x1",
	});
}

export default Component;
