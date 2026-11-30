import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/s3vnnvtzf.css';
import '../../css/x/xpto75b9s.css';
import '../../css/p/pa7yzpbyc.css';
import '../../css/x/xzjj-9b2n.css';
import '../../css/s/srwmimt6b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGRyWwwe8W" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="s3vnnvtzf"/></mask><g mask="url(#SVGRyWwwe8W)"><path class="xpto75b9s"/><path class="pa7yzpbyc"/></g><path class="xzjj-9b2n"/><path class="srwmimt6b"/></g>`,
		"fallback": "kineticons:sticky-notes-filled",
	});
}

export default Component;
