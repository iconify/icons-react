import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/idcy18b1a.css';
import '../../css/s/s3azmuboo.css';
import '../../css/b/beipi3i_n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="idcy18b1a"/><path class="s3azmuboo"/><path class="beipi3i_n"/></g>`,
		"fallback": "iconaut:python",
	});
}

export default Component;
