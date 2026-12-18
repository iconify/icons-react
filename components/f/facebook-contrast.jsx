import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vdbbaccrq.css';
import '../../css/z/zzsv9_bsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vdbbaccrq"/><path class="zzsv9_bsc"/>`,
		"fallback": "pikaicons:facebook-contrast",
	});
}

export default Component;
