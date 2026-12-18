import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/to-5kdesz.css';
import '../../css/p/p_8w42_lk.css';
import '../../css/y/yv_t06s8u.css';
import '../../css/w/wxczmvvnm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="to-5kdesz"><path class="p_8w42_lk"/><path class="yv_t06s8u"/><path class="wxczmvvnm"/></g>`,
		"fallback": "biskit:document-favorite",
	});
}

export default Component;
