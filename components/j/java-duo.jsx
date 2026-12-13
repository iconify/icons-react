import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/u3pz4g42w.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xxo8-9btb.css';
import '../../css/w/wzmmo7-fu.css';
import '../../css/y/yxxrbvo_w.css';
import '../../css/h/hnzl5ovqc.css';
import '../../css/l/lzled6blo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary u3pz4g42w"/><g class="dt0cm9dhy primary"><path class="xxo8-9btb"/><path class="wzmmo7-fu"/><path class="yxxrbvo_w"/><path class="hnzl5ovqc"/><path class="lzled6blo"/></g>`,
		"fallback": "iconaut:java-duo",
	});
}

export default Component;
