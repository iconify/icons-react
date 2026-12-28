import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y5vgbcb_s.css';
import '../../css/h/hffwwyugn.css';
import '../../css/s/srw6wtwst.css';
import '../../css/o/olgb_3o_b.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y5vgbcb_s"/><path class="hffwwyugn"/><path class="srw6wtwst"/><path class="olgb_3o_b"/>`,
		"fallback": "flag:sg-4x3",
	});
}

export default Component;
