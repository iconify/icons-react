import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m3lqcmbkg.css';
import '../../css/l/lr02_ebwb.css';
import '../../css/z/zkgvk4bog.css';
import '../../css/u/uh6edkvmm.css';
import '../../css/p/pcm_oppbo.css';
import '../../css/g/glfpqop5h.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/n/nrm8ujpfo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="m3lqcmbkg"/><path class="lr02_ebwb"/><path class="zkgvk4bog"/><path class="uh6edkvmm"/><path class="pcm_oppbo"/><path class="glfpqop5h"/><path class="sxs-rfblv"/><path class="nrm8ujpfo"/></g>`,
		"fallback": "kineticons:locate-off-duotone",
	});
}

export default Component;
