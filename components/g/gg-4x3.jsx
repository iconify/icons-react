import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y5vgbcb_s.css';
import '../../css/b/byr_s012a.css';
import '../../css/y/y3be85bnb.css';
import '../../css/w/wzlg6hxnl.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y5vgbcb_s"/><path class="byr_s012a"/><path class="y3be85bnb"/><path class="wzlg6hxnl"/>`,
		"fallback": "flag:gg-4x3",
	});
}

export default Component;
