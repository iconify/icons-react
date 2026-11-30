import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/q/qljakeb8w.css';
import '../../css/y/ytokm0bow.css';
import '../../css/x/xzenzfbbf.css';
import '../../css/f/fv2f_ibfx.css';
import '../../css/m/m0w9ellyr.css';
import '../../css/i/irrffbcbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGe7ziMdIi" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="qljakeb8w"/><path class="ytokm0bow"/><path class="xzenzfbbf"/><path class="fv2f_ibfx"/></mask><g mask="url(#SVGe7ziMdIi)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g></g>`,
		"fallback": "kineticons:panel-left-dashed-filled",
	});
}

export default Component;
