import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/u/uilgr-blv.css';
import '../../css/x/x4-601ztt.css';
import '../../css/q/qfybojpch.css';
import '../../css/c/cgqe43bjn.css';
import '../../css/i/ijrtv7bgq.css';
import '../../css/a/apiw5qbyf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="uilgr-blv"/><path class="x4-601ztt"/><path class="qfybojpch"/><path class="cgqe43bjn"/><path class="ijrtv7bgq"/><path class="apiw5qbyf"/></g>`,
		"fallback": "kineticons:database-arrow-up-duotone",
	});
}

export default Component;
