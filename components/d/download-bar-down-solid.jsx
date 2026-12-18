import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/a6iglpzow.css';
import '../../css/t/tloh6rb2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="a6iglpzow"/><path class="tloh6rb2d"/>`,
		"fallback": "pikaicons:download-bar-down-solid",
	});
}

export default Component;
