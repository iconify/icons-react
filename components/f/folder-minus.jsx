import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/tsfqd-bgm.css';
import '../../css/v/vou9jibxt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="tsfqd-bgm"/><path class="vou9jibxt"/></g>`,
		"fallback": "matita:folder-minus",
	});
}

export default Component;
