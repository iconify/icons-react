import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zzbrkzbed.css';
import '../../css/z/z1kt05m3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zzbrkzbed"/><path class="z1kt05m3v"/>`,
		"fallback": "pikaicons:alert-triangle-duo-solid",
	});
}

export default Component;
