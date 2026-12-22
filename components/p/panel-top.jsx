import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/z/zbkb-4brp.css';
import '../../css/b/bsylh3d1v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="zbkb-4brp"/><path class="bsylh3d1v"/></g>`,
		"fallback": "matita:panel-top",
	});
}

export default Component;
