import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/il-m7-bgx.css';
import '../../css/c/cd5mfpgqy.css';
import '../../css/h/hf617yxtt.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/p/pg3yt0bht.css';
import '../../css/a/a0gtrrbuj.css';
import '../../css/j/j_df9acfb.css';
import '../../css/q/qepizpbvs.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="il-m7-bgx"/><path class="cd5mfpgqy"/><path class="hf617yxtt"/><g class="n52mgrb1s"><path class="pg3yt0bht"/><path class="a0gtrrbuj"/><path class="j_df9acfb"/></g><path class="qepizpbvs"/><path class="rsrhfac5n"/></g>`,
		"fallback": "fmicon:gps-slash-twotone",
	});
}

export default Component;
