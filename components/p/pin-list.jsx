import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c7u_mbc2e.css';
import '../../css/i/itif2vo7l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c7u_mbc2e"/><path class="itif2vo7l"/></g>`,
		"fallback": "biskit:pin-list",
	});
}

export default Component;
