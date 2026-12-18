import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hnyrtt1wy.css';
import '../../css/d/dbxxbsyiw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hnyrtt1wy"/><path class="dbxxbsyiw"/>`,
		"fallback": "pikaicons:twitter-contrast",
	});
}

export default Component;
