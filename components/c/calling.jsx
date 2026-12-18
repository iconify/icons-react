import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zomr9fofl.css';
import '../../css/g/g69x6hbsc.css';
import '../../css/q/qv1awpb-q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zomr9fofl"/><path class="g69x6hbsc"/><path class="qv1awpb-q"/></g>`,
		"fallback": "biskit:calling",
	});
}

export default Component;
