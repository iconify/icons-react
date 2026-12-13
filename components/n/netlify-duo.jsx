import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t-0jhmnep.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/km82m5vli.css';
import '../../css/x/xw39wz3zw.css';
import '../../css/c/cy2ab0tvq.css';
import '../../css/u/umadpu--e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary t-0jhmnep"/><g class="dt0cm9dhy primary"><path class="km82m5vli"/><path class="xw39wz3zw"/><path class="cy2ab0tvq"/><path class="umadpu--e"/></g>`,
		"fallback": "iconaut:netlify-duo",
	});
}

export default Component;
