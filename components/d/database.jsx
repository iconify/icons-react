import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wf3ob64_z.css';
import '../../css/w/wwgkfojga.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wf3ob64_z"/><path class="wwgkfojga"/></g>`,
		"fallback": "vadivam:database",
	});
}

export default Component;
