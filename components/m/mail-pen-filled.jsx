import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/l/l_jgpab1b.css';
import '../../css/a/a96d_jb-a.css';
import '../../css/k/k_n33lbfi.css';
import '../../css/a/a_uofzdcb.css';
import '../../css/z/zxdowibgx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGnnOdfd1E" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="l_jgpab1b"/></mask><g mask="url(#SVGnnOdfd1E)"><path class="a96d_jb-a"/><path class="k_n33lbfi"/><path class="a_uofzdcb"/></g><path class="zxdowibgx"/></g>`,
		"fallback": "kineticons:mail-pen-filled",
	});
}

export default Component;
