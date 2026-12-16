import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/zz8cv9b4v.css';
import '../../css/g/gc2lzw6dv.css';
import '../../css/q/qd8r6exmq.css';
import '../../css/z/zxmiv_o7q.css';
import '../../css/j/jce7csj1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k zz8cv9b4v"/><path class="gc2lzw6dv wm-a"/><path class="qd8r6exmq wm-shadow"/><path class="wm-k zxmiv_o7q"/><path class="jce7csj1s wm-a"/></g>`,
		"fallback": "withicons:flower-2-engrave",
	});
}

export default Component;
