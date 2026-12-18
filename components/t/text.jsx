import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/ccmyd6bzy.css';
import '../../css/o/ojv2i-bxi.css';
import '../../css/o/o2446pryt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ccmyd6bzy"/><path class="ojv2i-bxi"/><path class="o2446pryt"/></g>`,
		"fallback": "biskit:text",
	});
}

export default Component;
