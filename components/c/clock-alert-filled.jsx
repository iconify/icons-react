import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/s2q32-m5e.css';
import '../../css/x/xgaluibtf.css';
import '../../css/t/t79nqbbdy.css';
import '../../css/z/zysg12gyt.css';
import '../../css/g/gl3vn9r7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGApnwAeFg" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="s2q32-m5e"/></mask><g mask="url(#SVGApnwAeFg)"><path class="xgaluibtf"/></g><path class="t79nqbbdy"/><path class="zysg12gyt"/><path class="gl3vn9r7g"/></g>`,
		"fallback": "kineticons:clock-alert-filled",
	});
}

export default Component;
