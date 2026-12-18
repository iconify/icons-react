import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hqz1ibc7a.css';
import '../../css/z/zi3trdbib.css';
import '../../css/c/c5iyckfjd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="hqz1ibc7a"/><path class="zi3trdbib"/><path class="c5iyckfjd"/>`,
		"fallback": "pikaicons:x-com-duo-stroke",
	});
}

export default Component;
