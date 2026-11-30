import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ywfa-8bzf.css';
import '../../css/t/t52a3hi-n.css';
import '../../css/w/wpzhz2bgp.css';
import '../../css/s/sysch4mtq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ywfa-8bzf"/><path class="t52a3hi-n"/><path class="wpzhz2bgp"/><path class="sysch4mtq"/></g>`,
		"fallback": "kubai-line:ad",
	});
}

export default Component;
