import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xht48ubgz.css';
import '../../css/b/b5omqob-v.css';
import '../../css/h/hq2x556mp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xht48ubgz"/><path class="b5omqob-v"/><path class="hq2x556mp"/></g>`,
		"fallback": "biskit:arrow-down-left-circle",
	});
}

export default Component;
