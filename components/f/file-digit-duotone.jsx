import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xutav-0sh.css';
import '../../css/e/eykm76bhz.css';
import '../../css/f/fzd-zfwgv.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/v/vschjtbow.css';
import '../../css/a/a3r83ly1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xutav-0sh"/><path class="eykm76bhz"/><path class="fzd-zfwgv"/><path class="boz1ay-3b"/><path class="vschjtbow"/><path class="a3r83ly1q"/><path class="eykm76bhz"/></g>`,
		"fallback": "kineticons:file-digit-duotone",
	});
}

export default Component;
