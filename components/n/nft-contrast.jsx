import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zc7gyrblk.css';
import '../../css/m/maa6l_03k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zc7gyrblk"/><path class="maa6l_03k"/>`,
		"fallback": "pikaicons:nft-contrast",
	});
}

export default Component;
