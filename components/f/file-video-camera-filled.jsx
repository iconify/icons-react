import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/m/mdxmzye_h.css';
import '../../css/k/kakefabpk.css';
import '../../css/h/hl3fghb-w.css';
import '../../css/f/fzd-zfwgv.css';
import '../../css/p/p8gdr24pc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGPTQctblX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/></mask><g mask="url(#SVGPTQctblX)"><path class="mdxmzye_h"/><path class="kakefabpk"/><path class="hl3fghb-w"/></g><path class="fzd-zfwgv"/><path class="p8gdr24pc"/></g>`,
		"fallback": "kineticons:file-video-camera-filled",
	});
}

export default Component;
