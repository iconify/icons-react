import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fbfm75bxm.css';
import '../../css/c/c4_o6b0hs.css';
import '../../css/q/q2xzxz7-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fbfm75bxm"/><path class="c4_o6b0hs"/><path class="q2xzxz7-j"/>`,
		"fallback": "pikaicons:user-love-heart-duo-solid",
	});
}

export default Component;
