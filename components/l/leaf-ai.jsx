import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z3n3tzpcp.css';
import '../../css/n/nr7a3xb2b.css';
import '../../css/j/jb_kk2byh.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="z3n3tzpcp"/><path class="nr7a3xb2b"/><path class="jb_kk2byh"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:leaf-ai",
	});
}

export default Component;
