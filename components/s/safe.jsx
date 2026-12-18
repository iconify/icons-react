import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c5i3qnbpg.css';
import '../../css/a/aq552ibfv.css';
import '../../css/i/ipsz91p_q.css';
import '../../css/h/h_xeolbsv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="c5i3qnbpg"/><path class="aq552ibfv"/><path class="ipsz91p_q"/><path class="h_xeolbsv"/></g>`,
		"fallback": "kubai-line:safe",
	});
}

export default Component;
