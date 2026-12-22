import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/t7kd2x66e.css';
import '../../css/v/ve35zj56s.css';
import '../../css/y/yvj3x2b3f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="t7kd2x66e"/><path class="ve35zj56s"/><path class="yvj3x2b3f"/></g>`,
		"fallback": "matita:save-all",
	});
}

export default Component;
