import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/ug9vhnb4m.css';
import '../../css/t/tbq118boi.css';
import '../../css/w/wmgb3c_7c.css';
import '../../css/w/w0v474b1o.css';
import '../../css/t/tze-y1zbo.css';
import '../../css/c/cptlwwbou.css';
import '../../css/r/r8gxl2e2z.css';
import '../../css/f/f7srs8bvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGok4XuVmy" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ug9vhnb4m"/></mask><mask id="SVGufHKDcjx" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="tbq118boi"/><path class="wmgb3c_7c"/></mask><g mask="url(#SVGok4XuVmy)"><path class="w0v474b1o"/><path class="tze-y1zbo"/><path class="cptlwwbou"/><path class="r8gxl2e2z"/></g><g mask="url(#SVGufHKDcjx)"><path class="f7srs8bvs"/></g></g>`,
		"fallback": "kineticons:sailboat-filled",
	});
}

export default Component;
