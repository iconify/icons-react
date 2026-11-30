import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cvd66h8hp.css';
import '../../css/q/qe18c6kpf.css';
import '../../css/i/inm0e5b-b.css';
import '../../css/n/nz7dsblyf.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/d/d-6478bvv.css';
import '../../css/p/paajc2btj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="cvd66h8hp"/><path class="qe18c6kpf"/><path class="inm0e5b-b"/><path class="nz7dsblyf"/><path class="sxs-rfblv"/><path class="d-6478bvv"/><path class="paajc2btj"/></g>`,
		"fallback": "kineticons:cannabis-off-duotone",
	});
}

export default Component;
