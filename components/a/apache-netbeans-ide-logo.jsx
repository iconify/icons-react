import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vuy2-ebkv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vuy2-ebkv"/>`,
		"fallback": "kineticons:apache-netbeans-ide-logo",
	});
}

export default Component;
