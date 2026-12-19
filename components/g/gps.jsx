import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/a087wxb2r.css';
import '../../css/j/jl2tn1bar.css';
import '../../css/c/cd5mfpgqy.css';
import '../../css/h/hf617yxtt.css';
import '../../css/a/a0gtrrbuj.css';
import '../../css/j/j_df9acfb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="a087wxb2r"/><path class="jl2tn1bar"/><path class="cd5mfpgqy"/><path class="hf617yxtt"/><path class="a0gtrrbuj"/><path class="j_df9acfb"/></g>`,
		"fallback": "fmicon:gps",
	});
}

export default Component;
