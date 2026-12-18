import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h1aiybqcb.css';
import '../../css/w/w1-2ld-im.css';
import '../../css/b/bjc63sbbc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h1aiybqcb"/><path class="w1-2ld-im"/><path class="bjc63sbbc"/>`,
		"fallback": "pikaicons:user-love-heart-solid",
	});
}

export default Component;
