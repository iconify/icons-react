import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/i05j_llsu.css';
import '../../css/e/eon0s_05r.css';
import '../../css/f/fvx4e4bpf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG5Xd1ybCP" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="i05j_llsu"/></mask><g mask="url(#SVG5Xd1ybCP)"><path class="eon0s_05r"/><path class="fvx4e4bpf"/></g></g>`,
		"fallback": "kineticons:thumbs-up-filled",
	});
}

export default Component;
