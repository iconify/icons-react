import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/swdhm088x.css';
import '../../css/s/s36s730xf.css';
import '../../css/c/c8qz4oc-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="swdhm088x"/><path class="s36s730xf"/><path class="c8qz4oc-t"/></g>`,
		"fallback": "biskit:pilcrow",
	});
}

export default Component;
