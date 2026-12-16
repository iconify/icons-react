import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/z/zfh-fr9py.css';
import '../../css/b/bjbqv270z.css';
import '../../css/l/lcww52lpq.css';
import '../../css/c/ccglxdplm.css';
import '../../css/x/xmw0jvauy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG9Rd0vb7z" x1="9" x2="15" y1="1.5" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path class="wm-s zfh-fr9py"/><path fill="url(#SVG9Rd0vb7z)" class="bjbqv270z"/><path class="lcww52lpq wm-a"/><path class="ccglxdplm wm-s"/><path class="wm-shine xmw0jvauy"/></g>`,
		"fallback": "withicons-utsav:printer-check",
	});
}

export default Component;
