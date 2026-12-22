import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/z/zxw7o5bvh.css';
import '../../css/i/ig-9luy6i.css';
import '../../css/q/qk-h9mbfh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="zxw7o5bvh"/><path class="ig-9luy6i"/><path class="qk-h9mbfh"/></g>`,
		"fallback": "matita:power-off",
	});
}

export default Component;
