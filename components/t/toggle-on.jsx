import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l15s3kb_w.css';
import '../../css/j/j1cf41bzj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l15s3kb_w"/><path class="j1cf41bzj"/>`,
		"fallback": "pikaicons:toggle-on",
	});
}

export default Component;
