import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hf46oxbcu.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/k/k955bab8b.css';
import '../../css/b/bpzs1c1st.css';
import '../../css/z/zfhvl7bwy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hf46oxbcu"/><g class="n52mgrb1s"><path class="k955bab8b"/><path class="bpzs1c1st"/><path class="zfhvl7bwy"/></g></g>`,
		"fallback": "fmicon:hourglass-twotone",
	});
}

export default Component;
