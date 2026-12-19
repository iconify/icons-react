import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rvfm02bjd.css';
import '../../css/z/zrmg6obpw.css';
import '../../css/l/lzwnn5fmy.css';
import '../../css/a/aixssybsy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rvfm02bjd"/><path class="zrmg6obpw"/><path class="lzwnn5fmy"/><path class="aixssybsy"/></g>`,
		"fallback": "fmicon:chart-3-twotone",
	});
}

export default Component;
