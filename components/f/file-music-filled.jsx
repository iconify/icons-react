import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/e/e8f6-rbkm.css';
import '../../css/i/i8xb4sbyv.css';
import '../../css/b/b8-dkwo4t.css';
import '../../css/v/vybouiput.css';
import '../../css/z/zan-rvb0w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGPTQctblX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/></mask><g mask="url(#SVGPTQctblX)"><path class="e8f6-rbkm"/><path class="i8xb4sbyv"/><path class="b8-dkwo4t"/></g><path class="vybouiput"/><path class="zan-rvb0w"/></g>`,
		"fallback": "kineticons:file-music-filled",
	});
}

export default Component;
