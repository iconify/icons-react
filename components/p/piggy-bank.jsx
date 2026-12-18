import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/khvtnjbry.css';
import '../../css/x/xxv657bdq.css';
import '../../css/a/a__5bpixw.css';
import '../../css/u/upmj80f1o.css';
import '../../css/t/t-lr-6bbt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="khvtnjbry"/><path class="xxv657bdq"/><path class="a__5bpixw"/><path class="upmj80f1o"/><path class="t-lr-6bbt"/></g>`,
		"fallback": "kubai-line:piggy-bank",
	});
}

export default Component;
