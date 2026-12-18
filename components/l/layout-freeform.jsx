import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xdnoe2baz.css';
import '../../css/k/kbk_x22-r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xdnoe2baz"/><path class="kbk_x22-r"/></g>`,
		"fallback": "biskit:layout-freeform",
	});
}

export default Component;
