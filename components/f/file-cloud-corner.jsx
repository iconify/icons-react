import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wvmjowi0h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wvmjowi0h"/>`,
		"fallback": "qingicon:file-cloud-corner",
	});
}

export default Component;
