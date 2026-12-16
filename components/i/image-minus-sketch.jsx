import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/esp2wx3jy.css';
import '../../css/z/zrdjh50vw.css';
import '../../css/t/t2s63sbxv.css';
import '../../css/k/k3sm9sbrh.css';
import '../../css/c/c65mswbpq.css';
import '../../css/r/rr2njva6j.css';
import '../../css/u/u27792bbj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="esp2wx3jy"/><path class="wm-k zrdjh50vw"/><path class="t2s63sbxv wm-a"/><path class="k3sm9sbrh wm-s"/><path class="c65mswbpq wm-k"/><path class="rr2njva6j wm-a"/><path class="u27792bbj wm-s"/></g>`,
		"fallback": "withicons:image-minus-sketch",
	});
}

export default Component;
