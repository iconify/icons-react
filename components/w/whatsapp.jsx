import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j1qz2s_0a.css';
import '../../css/b/botv2ubel.css';

const viewBox = {"width":720,"height":720};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j1qz2s_0a"/><path class="botv2ubel cls-1"/>`,
		"fallback": "thesvg:whatsapp",
	});
}

export default Component;
