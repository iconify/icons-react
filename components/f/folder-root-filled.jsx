import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/n/np7mm-vyb.css';
import '../../css/s/s-6wk4bpg.css';
import '../../css/p/pwffmtb4e.css';
import '../../css/k/kdhzq9elx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGsUt4fbYK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="np7mm-vyb"/><path class="s-6wk4bpg"/></mask><g mask="url(#SVGsUt4fbYK)"><path class="pwffmtb4e"/><path class="kdhzq9elx"/></g></g>`,
		"fallback": "kineticons:folder-root-filled",
	});
}

export default Component;
