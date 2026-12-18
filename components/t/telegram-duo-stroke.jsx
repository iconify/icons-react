import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g61__n7ju.css';
import '../../css/x/xr_6pdz5x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g61__n7ju"/><path class="xr_6pdz5x"/>`,
		"fallback": "pikaicons:telegram-duo-stroke",
	});
}

export default Component;
