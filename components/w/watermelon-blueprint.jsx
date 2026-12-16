import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/e/e8ec07r2b.css';
import '../../css/b/b5uyfdclu.css';
import '../../css/h/h249wti1f.css';
import '../../css/z/zua1r-k4i.css';
import '../../css/h/h-xt0z5nn.css';
import '../../css/g/gbxhy2htb.css';
import '../../css/a/agqy1j0-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="e8ec07r2b wm-deco"/><path class="b5uyfdclu wm-deco"/><path class="h249wti1f wm-deco"/><path class="wm-k zua1r-k4i"/><path class="h-xt0z5nn wm-a"/><path class="gbxhy2htb wm-s"/><path class="agqy1j0-t wm-k"/></g>`,
		"fallback": "withicons:watermelon-blueprint",
	});
}

export default Component;
