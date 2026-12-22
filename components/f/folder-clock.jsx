import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/k1f7y1mkl.css';
import '../../css/j/jzwbs7b3c.css';
import '../../css/v/vswzoebaw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="k1f7y1mkl"/><path class="jzwbs7b3c"/><path class="vswzoebaw"/></g>`,
		"fallback": "matita:folder-clock",
	});
}

export default Component;
