import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r-paaab1k.css';
import '../../css/i/is6_vcctw.css';
import '../../css/g/gd6py_b_p.css';
import '../../css/x/xu-2md27x.css';
import '../../css/c/cetl_bc9d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r-paaab1k"/><path class="is6_vcctw"/><path class="gd6py_b_p"/><path class="xu-2md27x"/><path class="cetl_bc9d"/></g>`,
		"fallback": "kubai-line:solar-panel",
	});
}

export default Component;
