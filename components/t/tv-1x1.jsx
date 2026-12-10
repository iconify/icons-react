import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/ph7ywgniq.css';
import '../../css/p/ppczo4bnc.css';
import '../../css/q/qrfyc6bed.css';
import '../../css/c/c1kcvvb4w.css';
import '../../css/x/xhw8iabej.css';
import '../../css/v/v3canabei.css';
import '../../css/n/nq95cbqdb.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ph7ywgniq"/><path class="ppczo4bnc"/><path class="qrfyc6bed"/><path class="c1kcvvb4w"/><path class="xhw8iabej"/><path class="v3canabei"/><path class="nq95cbqdb"/>`,
		"fallback": "flag:tv-1x1",
	});
}

export default Component;
