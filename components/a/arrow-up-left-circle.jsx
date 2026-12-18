import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yp9hz_b9o.css';
import '../../css/d/dgikhm50s.css';
import '../../css/y/yunaau1lf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yp9hz_b9o"/><path class="dgikhm50s"/><path class="yunaau1lf"/></g>`,
		"fallback": "biskit:arrow-up-left-circle",
	});
}

export default Component;
