import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z-a86b9uj.css';
import '../../css/l/lpdr4isyt.css';
import '../../css/j/jk-uuuipx.css';
import '../../css/z/zydznyx2a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="z-a86b9uj"><path class="lpdr4isyt"/><path class="jk-uuuipx"/></g><path class="zydznyx2a"/>`,
		"fallback": "pikaicons:three-dots-menu-vertical-duo-stroke",
	});
}

export default Component;
