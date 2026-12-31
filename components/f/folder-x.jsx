import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v22osfb4r.css';
import '../../css/p/pv165b9hq.css';
import '../../css/z/zv8c8mbtn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="v22osfb4r"/><path class="pv165b9hq"/><path class="zv8c8mbtn"/></g>`,
		"fallback": "kubai-line:folder-x",
	});
}

export default Component;
