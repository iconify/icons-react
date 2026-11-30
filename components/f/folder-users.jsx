import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rd0jfxb5y.css';
import '../../css/e/e0u-up2qt.css';
import '../../css/a/a3tnvq-av.css';
import '../../css/d/drbofgbmc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rd0jfxb5y"/><path class="e0u-up2qt"/><path class="a3tnvq-av"/><path class="drbofgbmc"/></g>`,
		"fallback": "kineticons:folder-users",
	});
}

export default Component;
