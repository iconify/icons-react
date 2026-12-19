import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nuw5eek0r.css';
import '../../css/z/zcup-3pfm.css';
import '../../css/h/hoei7ybaw.css';
import '../../css/d/dcofe3xjp.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nuw5eek0r"/><path class="zcup-3pfm"/><path class="hoei7ybaw"/><path class="dcofe3xjp"/><path class="rsrhfac5n"/></g>`,
		"fallback": "fmicon:volume-slash",
	});
}

export default Component;
