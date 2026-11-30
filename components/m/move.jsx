import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ygrcqpbvd.css';
import '../../css/s/smt26gbvz.css';
import '../../css/l/ljitaibne.css';
import '../../css/z/z6pfk24wa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ygrcqpbvd"/><path class="smt26gbvz"/><path class="ljitaibne"/><path class="z6pfk24wa"/></g>`,
		"fallback": "kubai-line:move",
	});
}

export default Component;
