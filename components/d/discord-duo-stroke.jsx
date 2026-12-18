import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v24otgxhq.css';
import '../../css/n/nr3_d1tvt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v24otgxhq"/><path class="nr3_d1tvt"/>`,
		"fallback": "pikaicons:discord-duo-stroke",
	});
}

export default Component;
