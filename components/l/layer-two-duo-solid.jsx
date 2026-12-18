import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/ajmb4acha.css';
import '../../css/k/kes5xqbrn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ajmb4acha"/><path class="kes5xqbrn"/>`,
		"fallback": "pikaicons:layer-two-duo-solid",
	});
}

export default Component;
