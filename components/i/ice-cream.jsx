import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/i/i-d-_1b5i.css';
import '../../css/n/nf5eu5bcc.css';
import '../../css/s/snw4r7vmw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGTYCTob7W" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="i-d-_1b5i"/></mask></defs><g mask="url(#SVGTYCTob7W)"><path class="nf5eu5bcc"/></g><path class="snw4r7vmw"/></g>`,
		"fallback": "kubai-line:ice-cream",
	});
}

export default Component;
