import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/g7gi-vv-o.css';
import '../../css/d/d74u3dbfh.css';
import '../../css/c/cdjrxib2u.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="g7gi-vv-o"/><path class="d74u3dbfh"/><path class="cdjrxib2u"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:workflow-ai",
	});
}

export default Component;
