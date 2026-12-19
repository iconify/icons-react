import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wyys3bbbm.css';
import '../../css/y/y8cm1ob4a.css';
import '../../css/v/v4e3hyb7j.css';
import '../../css/p/p1di0prju.css';
import '../../css/b/brt20abmj.css';
import '../../css/a/a95r1uinh.css';
import '../../css/e/e9fe0kb9e.css';
import '../../css/z/zkm1k6ntq.css';
import '../../css/a/aa1me17bb.css';
import '../../css/r/r7wldbbku.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wyys3bbbm"/><path class="y8cm1ob4a"/><path class="v4e3hyb7j"/><path class="p1di0prju"/><path class="brt20abmj"/><path class="a95r1uinh"/><path class="e9fe0kb9e"/><path class="zkm1k6ntq"/><path class="aa1me17bb"/><path class="r7wldbbku"/></g>`,
		"fallback": "fmicon:driving-twotone",
	});
}

export default Component;
