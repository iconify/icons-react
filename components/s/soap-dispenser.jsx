import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f78gu6bsz.css';
import '../../css/a/al488qtpb.css';
import '../../css/c/cctomfqxj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="f78gu6bsz"/><path class="al488qtpb"/><line x1="12" x2="12" y1="8" y2="4.5"/><path class="cctomfqxj"/><line x1="6" x2="18" y1="14.5" y2="14.5"/></g>`,
		"fallback": "nodo:soap-dispenser",
	});
}

export default Component;
