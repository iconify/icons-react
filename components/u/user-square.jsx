import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cfh2k6bnq.css';
import '../../css/k/kybv6g2gj.css';
import '../../css/j/jm911gb9r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cfh2k6bnq"/><path class="kybv6g2gj"/><path class="jm911gb9r"/></g>`,
		"fallback": "kubai-line:user-square",
	});
}

export default Component;
