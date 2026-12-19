import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q--ab44qw.css';
import '../../css/x/xddxg9qxd.css';
import '../../css/p/p2yja5d2y.css';
import '../../css/s/s8vv-fssa.css';
import '../../css/t/t9ltz_7ux.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q--ab44qw"/><path class="xddxg9qxd"/><path class="p2yja5d2y"/><path class="s8vv-fssa"/><path class="t9ltz_7ux"/></g>`,
		"fallback": "fmicon:align-vertically-twotone",
	});
}

export default Component;
