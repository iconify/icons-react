import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/y/ye9pj0i3d.css';
import '../../css/n/ngt2mcn4f.css';
import '../../css/s/s_lkhubtn.css';
import '../../css/t/tzh90sbdp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="ye9pj0i3d"/><path class="ngt2mcn4f wm-k"/><path class="s_lkhubtn wm-k"/><path class="tzh90sbdp wm-a"/></g>`,
		"fallback": "withicons:file-scan-sketch",
	});
}

export default Component;
