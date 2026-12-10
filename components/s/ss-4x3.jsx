import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y5vgbcb_s.css';
import '../../css/y/yppwybb1q.css';
import '../../css/l/l5o_kbd6o.css';
import '../../css/d/d_pkdmb5q.css';
import '../../css/h/hmkugxtnl.css';
import '../../css/u/ur5lbrbnw.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y5vgbcb_s"/><path class="yppwybb1q"/><path class="l5o_kbd6o"/><path class="d_pkdmb5q"/><path class="hmkugxtnl"/><path class="ur5lbrbnw"/>`,
		"fallback": "flag:ss-4x3",
	});
}

export default Component;
