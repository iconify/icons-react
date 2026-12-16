import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/a/ayqjo3syz.css';
import '../../css/z/znyv6fbnw.css';
import '../../css/o/omfp88c7l.css';
import '../../css/x/xoqw7qbzc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ayqjo3syz"/><path class="wm-shine znyv6fbnw"/><path class="omfp88c7l wm-k"/><path class="wm-a xoqw7qbzc"/></g>`,
		"fallback": "withicons-kawaii:bee",
	});
}

export default Component;
