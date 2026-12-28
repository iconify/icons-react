import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tpvy-cw-i.css';
import '../../css/x/xenr55hzn.css';
import '../../css/s/s_wp055nf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tpvy-cw-i"/><circle class="xenr55hzn"/><circle class="s_wp055nf"/></g>`,
		"fallback": "lucide:car-zap",
	});
}

export default Component;
