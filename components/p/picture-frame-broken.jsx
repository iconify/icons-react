import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u4sdehbeg.css';
import '../../css/a/ahf7kkb2c.css';
import '../../css/q/qg6ple7st.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u4sdehbeg"/><path class="ahf7kkb2c"/><path class="qg6ple7st"/></g>`,
		"fallback": "fmicon:picture-frame-broken",
	});
}

export default Component;
