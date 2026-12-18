import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wjqyxhehu.css';
import '../../css/a/a72_vubwk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wjqyxhehu"/><path class="a72_vubwk"/>`,
		"fallback": "pikaicons:external-link-square-solid",
	});
}

export default Component;
