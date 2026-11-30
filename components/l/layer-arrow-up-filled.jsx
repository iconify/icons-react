import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/ptokzwjjc.css';
import '../../css/v/vz5_96p_s.css';
import '../../css/d/dz6hegb0z.css';
import '../../css/k/kw5m91bzw.css';
import '../../css/q/qza_qbsdo.css';
import '../../css/v/vi6y1lb4b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG92QCGerD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ptokzwjjc"/></mask><mask id="SVGlSro6car" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="vz5_96p_s"/></mask><g mask="url(#SVG92QCGerD)"><path class="dz6hegb0z"/></g><g mask="url(#SVGlSro6car)"><path class="kw5m91bzw"/></g><path class="qza_qbsdo"/><path class="vi6y1lb4b"/></g>`,
		"fallback": "kineticons:layer-arrow-up-filled",
	});
}

export default Component;
