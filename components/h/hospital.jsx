import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/u/uywvhz-8b.css';
import '../../css/e/erhmtjv1p.css';
import '../../css/k/kt87bub9s.css';
import '../../css/j/ju4nmgbkt.css';
import '../../css/o/os_jrw_ti.css';
import '../../css/j/jgtis7b9v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="uywvhz-8b"/><path class="erhmtjv1p"/><path class="kt87bub9s wm-shine"/><path class="ju4nmgbkt wm-k"/><path class="os_jrw_ti wm-a"/><path class="jgtis7b9v wm-deco"/></g>`,
		"fallback": "withicons-kawaii:hospital",
	});
}

export default Component;
