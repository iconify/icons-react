import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j2fwloyuv.css';
import '../../css/a/a6iglpzow.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="j2fwloyuv"/><path class="a6iglpzow"/>`,
		"fallback": "pikaicons:download-bar-down-duo-solid",
	});
}

export default Component;
