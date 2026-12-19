import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z9iqubbdo.css';
import '../../css/h/haemuoxkz.css';
import '../../css/l/lrj14zynt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z9iqubbdo"/><path class="haemuoxkz"/><path class="lrj14zynt"/></g>`,
		"fallback": "fmicon:3dcube-broken",
	});
}

export default Component;
