import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/k/k0l633lzq.css';
import '../../css/e/eaxxfbc6t.css';
import '../../css/l/l4vdwj_xz.css';
import '../../css/k/kctu6fbwh.css';
import '../../css/b/b2qohnadj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="k0l633lzq"/><path class="eaxxfbc6t wm-shine"/><path class="l4vdwj_xz wm-k"/><path class="kctu6fbwh wm-a"/><path class="b2qohnadj wm-deco"/></g>`,
		"fallback": "withicons-kawaii:switch-camera",
	});
}

export default Component;
