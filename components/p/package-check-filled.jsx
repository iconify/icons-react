import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/z/zo9a0n59x.css';
import '../../css/s/s1u9s5b9w.css';
import '../../css/v/vaq4ulb2p.css';
import '../../css/e/e5z2_w3jx.css';
import '../../css/a/a6qpeflvy.css';
import '../../css/n/n4cavdrlx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGRmyaRb7U" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="zo9a0n59x"/><path class="s1u9s5b9w"/><path class="vaq4ulb2p"/></mask><g mask="url(#SVGRmyaRb7U)"><path class="e5z2_w3jx"/></g><path class="a6qpeflvy"/><path class="n4cavdrlx"/></g>`,
		"fallback": "kineticons:package-check-filled",
	});
}

export default Component;
