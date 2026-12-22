import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/z/zxm-f4l3x.css';
import '../../css/o/o083ubctb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="zxm-f4l3x"/><path class="o083ubctb"/></g>`,
		"fallback": "matita:circle-off",
	});
}

export default Component;
