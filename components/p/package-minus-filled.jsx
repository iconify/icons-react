import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/z/zo9a0n59x.css';
import '../../css/s/s1u9s5b9w.css';
import '../../css/v/vaq4ulb2p.css';
import '../../css/b/binjfwbpi.css';
import '../../css/f/fqc6w8b5l.css';
import '../../css/z/z1c56nsek.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGRmyaRb7U" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="zo9a0n59x"/><path class="s1u9s5b9w"/><path class="vaq4ulb2p"/></mask><g mask="url(#SVGRmyaRb7U)"><path class="binjfwbpi"/></g><path class="fqc6w8b5l"/><path class="z1c56nsek"/></g>`,
		"fallback": "kineticons:package-minus-filled",
	});
}

export default Component;
