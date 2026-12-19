import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/o/ogvlbkbxu.css';
import '../../css/z/z-jkz1bgd.css';
import '../../css/v/vrqe1fbxi.css';
import '../../css/a/a1lddobxk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="ogvlbkbxu"/><path class="z-jkz1bgd"/></g><path class="vrqe1fbxi"/><path class="a1lddobxk"/></g>`,
		"fallback": "fmicon:document-previous-twotone",
	});
}

export default Component;
