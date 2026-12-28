import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pue47qcnj.css';
import '../../css/o/opdtjlbjs.css';
import '../../css/y/ya4uwebtg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pue47qcnj"/><path class="opdtjlbjs"/><path class="ya4uwebtg"/></g>`,
		"fallback": "kubai-line:file-stack",
	});
}

export default Component;
