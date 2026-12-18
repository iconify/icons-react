import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yd-0plynx.css';
import '../../css/j/ju2d-poae.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yd-0plynx"/><path class="ju2d-poae"/></g>`,
		"fallback": "nodo:arrow-u-up-right",
	});
}

export default Component;
