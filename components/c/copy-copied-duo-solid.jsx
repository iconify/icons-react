import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l8_jdtj6l.css';
import '../../css/z/zsrfa4b-u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l8_jdtj6l"/><path clip-rule="evenodd" class="zsrfa4b-u"/>`,
		"fallback": "pikaicons:copy-copied-duo-solid",
	});
}

export default Component;
