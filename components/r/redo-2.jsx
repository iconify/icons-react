import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wole0cbgf.css';
import '../../css/s/s62vkr3de.css';
import '../../css/r/rt14qvp2q.css';
import '../../css/e/efjjtmo8a.css';
import '../../css/k/kc6wqaczw.css';
import '../../css/x/x08k-o8sb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="wm-k wole0cbgf"/><path class="s62vkr3de wm-k"/><path class="rt14qvp2q wm-k"/><path class="efjjtmo8a wm-a"/><path class="kc6wqaczw wm-a"/><path class="wm-a x08k-o8sb"/></g>`,
		"fallback": "withicons-anime:redo-2",
	});
}

export default Component;
