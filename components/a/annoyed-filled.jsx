import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/b/bsu2g_buk.css';
import '../../css/o/oyx99gr7p.css';
import '../../css/c/cni1to0dd.css';
import '../../css/s/s9nciw7qz.css';
import '../../css/n/n1xnc4fyw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGzzRntcvp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="bsu2g_buk"/><path class="oyx99gr7p"/><path class="cni1to0dd"/></mask><g mask="url(#SVGzzRntcvp)"><path class="s9nciw7qz"/><path class="n1xnc4fyw"/></g></g>`,
		"fallback": "kineticons:annoyed-filled",
	});
}

export default Component;
