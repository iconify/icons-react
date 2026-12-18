import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v4v20lblo.css';
import '../../css/b/b0b9fjnfl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v4v20lblo"/><path class="b0b9fjnfl"/>`,
		"fallback": "pikaicons:bulb-on-duo-solid",
	});
}

export default Component;
