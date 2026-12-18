import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y2z_6rbfi.css';
import '../../css/m/m_i1-drxh.css';
import '../../css/m/m-v7cz7kd.css';
import '../../css/t/t4i5wyb0y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y2z_6rbfi"/><path class="m_i1-drxh"/><path class="m-v7cz7kd"/><path class="t4i5wyb0y"/></g>`,
		"fallback": "kubai-line:notepad",
	});
}

export default Component;
