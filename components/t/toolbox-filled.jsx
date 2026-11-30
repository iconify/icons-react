import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/r/rmds6_bpn.css';
import '../../css/h/hhb5rfbjq.css';
import '../../css/b/b54nosb7y.css';
import '../../css/e/eq635vcbl.css';
import '../../css/z/z5fu53b2j.css';
import '../../css/u/ua2i3cbpb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG4xyEKkpp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="rmds6_bpn"/><path class="hhb5rfbjq"/><path class="b54nosb7y"/></mask><g mask="url(#SVG4xyEKkpp)"><path class="eq635vcbl"/><path class="z5fu53b2j"/></g><path class="ua2i3cbpb"/></g>`,
		"fallback": "kineticons:toolbox-filled",
	});
}

export default Component;
