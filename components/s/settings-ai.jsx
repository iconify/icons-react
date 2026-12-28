import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hay39ubqu.css';
import '../../css/u/uziyr_bpy.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hay39ubqu"/><path class="uziyr_bpy"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:settings-ai",
	});
}

export default Component;
