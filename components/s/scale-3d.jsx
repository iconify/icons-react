import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qbvdrbc_g.css';
import '../../css/z/z43yhmbnd.css';
import '../../css/e/ecpxt3brk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qbvdrbc_g"/><path class="z43yhmbnd"/><path class="ecpxt3brk"/></g>`,
		"fallback": "kubai-line:scale-3d",
	});
}

export default Component;
