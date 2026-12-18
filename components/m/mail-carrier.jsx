import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kld470o1s.css';
import '../../css/p/p7es72b_w.css';
import '../../css/w/w5h0e77dt.css';
import '../../css/t/tpa1sqs1y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kld470o1s"/><line x1="6.5" x2="15" y1="7.5" y2="7.5"/><path class="p7es72b_w"/><rect class="w5h0e77dt"/><path class="tpa1sqs1y"/></g>`,
		"fallback": "nodo:mail-carrier",
	});
}

export default Component;
