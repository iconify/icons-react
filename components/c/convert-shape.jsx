import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ovrhtybcd.css';
import '../../css/h/h895evbwb.css';
import '../../css/l/l6il7sbga.css';
import '../../css/c/cxcd3v28b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ovrhtybcd"/><path class="h895evbwb"/><path class="l6il7sbga"/><path class="cxcd3v28b"/></g>`,
		"fallback": "biskit:convert-shape",
	});
}

export default Component;
