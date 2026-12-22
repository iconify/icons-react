import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/vd5ngebdd.css';
import '../../css/a/alwq7mbfo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="vd5ngebdd"/><path class="alwq7mbfo"/></g>`,
		"fallback": "matita:signpost",
	});
}

export default Component;
