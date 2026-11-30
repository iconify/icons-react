import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gp_8x1bzb.css';
import '../../css/z/z0b6c2ukf.css';
import '../../css/g/gkev6-qxf.css';
import '../../css/s/srlxvmbyg.css';
import '../../css/o/o1e7g6wpg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="gp_8x1bzb"><path class="z0b6c2ukf"/><path class="gkev6-qxf"/><path class="srlxvmbyg"/><path class="o1e7g6wpg"/></g>`,
		"fallback": "kubai-line:chart-bar",
	});
}

export default Component;
