import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rek90zbbt.css';
import '../../css/h/htb733bih.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rek90zbbt"/><path class="htb733bih"/>`,
		"fallback": "pikaicons:arrow-down-duo-stroke",
	});
}

export default Component;
