import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/ig50veboi.css';
import '../../css/s/swerv6_fg.css';
import '../../css/a/as_n1umbn.css';
import '../../css/b/bpzl4bkjl.css';
import '../../css/a/ach2ftb_w.css';
import '../../css/x/xiwlxma7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ig50veboi wm-shadow"/><path class="swerv6_fg"/><path class="as_n1umbn"/><path class="bpzl4bkjl"/><path class="ach2ftb_w"/><path class="xiwlxma7v"/></g>`,
		"fallback": "withicons-retro:folder-git",
	});
}

export default Component;
