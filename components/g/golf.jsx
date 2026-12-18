import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fs_iyhbgw.css';
import '../../css/f/fctizkbyu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fs_iyhbgw"/><path class="fctizkbyu"/></g>`,
		"fallback": "biskit:golf",
	});
}

export default Component;
