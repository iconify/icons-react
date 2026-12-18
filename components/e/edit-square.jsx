import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/g/g3sa_jb8y.css';
import '../../css/d/d14axfbvs.css';
import '../../css/m/mmz6kwbqp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="g3sa_jb8y"/><path class="d14axfbvs"/><path class="mmz6kwbqp"/></g>`,
		"fallback": "biskit:edit-square",
	});
}

export default Component;
