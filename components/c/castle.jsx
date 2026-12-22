import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/jf08cwbtw.css';
import '../../css/z/zfo3ivb0t.css';
import '../../css/y/y1_am-bmp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="jf08cwbtw"/><path class="zfo3ivb0t"/><path class="y1_am-bmp"/></g>`,
		"fallback": "matita:castle",
	});
}

export default Component;
