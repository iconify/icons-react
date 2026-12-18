import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jmyo2obeb.css';
import '../../css/b/boev9acsg.css';
import '../../css/b/bdfwng4zn.css';
import '../../css/l/lg2qxsb_j.css';
import '../../css/t/t3ac__wkv.css';
import '../../css/x/xmj1timpf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="jmyo2obeb"/><path class="boev9acsg"/><path class="bdfwng4zn"/><path class="lg2qxsb_j"/><path class="t3ac__wkv"/><path class="xmj1timpf"/></g>`,
		"fallback": "kubai-line:qr-code",
	});
}

export default Component;
