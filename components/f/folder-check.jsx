import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x_47mpi9f.css';
import '../../css/n/ndr-99iky.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x_47mpi9f"/><path class="ndr-99iky"/></g>`,
		"fallback": "biskit:folder-check",
	});
}

export default Component;
