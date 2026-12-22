import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f9s0etbdg.css';
import '../../css/o/o_wjx4k8s.css';
import '../../css/f/f39zf45re.css';
import '../../css/s/sgovrqx4f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="f9s0etbdg"/><path class="o_wjx4k8s"/><path class="f39zf45re"/><path class="sgovrqx4f"/></g>`,
		"fallback": "kubai-line:cloud-rain-wind",
	});
}

export default Component;
