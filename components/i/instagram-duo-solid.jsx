import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rr62cmhnm.css';
import '../../css/q/q1t387b8a.css';
import '../../css/o/o-rztwbcn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rr62cmhnm"/><path class="q1t387b8a"/><path class="o-rztwbcn"/>`,
		"fallback": "pikaicons:instagram-duo-solid",
	});
}

export default Component;
