import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y5vgbcb_s.css';
import '../../css/h/hedzgfzpk.css';
import '../../css/t/t2k7_532k.css';
import '../../css/p/pjiexb_ak.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y5vgbcb_s"/><path class="hedzgfzpk"/><path class="t2k7_532k"/><path class="pjiexb_ak"/>`,
		"fallback": "flag:mh-4x3",
	});
}

export default Component;
