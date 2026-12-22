import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/kq0926b8r.css';
import '../../css/u/u8un38hrb.css';
import '../../css/f/fj9on1b8k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="kq0926b8r"/><path class="u8un38hrb"/><path class="fj9on1b8k"/></g>`,
		"fallback": "matita:mails",
	});
}

export default Component;
