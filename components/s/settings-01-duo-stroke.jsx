import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s0xwi_tfl.css';
import '../../css/g/ggah5onun.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="s0xwi_tfl"/><path class="ggah5onun"/>`,
		"fallback": "pikaicons:settings-01-duo-stroke",
	});
}

export default Component;
