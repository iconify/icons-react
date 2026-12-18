import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zj7nqybvr.css';
import '../../css/q/qlh2ixeju.css';
import '../../css/s/s3yn4fbdc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zj7nqybvr"/><path class="qlh2ixeju"/><line x1="10" x2="13" y1="10.5" y2="10.5"/><path class="s3yn4fbdc"/></g>`,
		"fallback": "nodo:dictionary-search",
	});
}

export default Component;
