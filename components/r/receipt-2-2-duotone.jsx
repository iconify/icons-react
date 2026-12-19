import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mi2ev9yqz.css';
import '../../css/c/cca7nxb6m.css';
import '../../css/a/aporv1bll.css';
import '../../css/k/ko22-rb0a.css';
import '../../css/q/qqbk7vt0e.css';
import '../../css/q/q9jop6bpv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mi2ev9yqz"/><path class="cca7nxb6m"/><path class="aporv1bll"/></g><path class="ko22-rb0a"/><path class="qqbk7vt0e"/><path class="q9jop6bpv"/></g>`,
		"fallback": "fmicon:receipt-2-2-duotone",
	});
}

export default Component;
