import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sw3u77b9v.css';
import '../../css/c/c9wfd5j8z.css';
import '../../css/d/dxhadunkb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sw3u77b9v"/><path class="c9wfd5j8z"/><path class="dxhadunkb"/></g>`,
		"fallback": "fmicon:messages",
	});
}

export default Component;
