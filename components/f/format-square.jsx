import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rjn-1roxi.css';
import '../../css/y/y5g6tv4so.css';
import '../../css/h/hffjn1sxz.css';
import '../../css/x/xmibnac4r.css';
import '../../css/f/f7_f02b_k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rjn-1roxi"/><path class="y5g6tv4so"/><path class="hffjn1sxz"/><path class="xmibnac4r"/><path class="f7_f02b_k"/></g>`,
		"fallback": "biskit:format-square",
	});
}

export default Component;
