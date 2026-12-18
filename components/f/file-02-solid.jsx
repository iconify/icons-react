import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dnq47ubis.css';
import '../../css/a/axba0xb3u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dnq47ubis"/><path class="axba0xb3u"/>`,
		"fallback": "pikaicons:file-02-solid",
	});
}

export default Component;
