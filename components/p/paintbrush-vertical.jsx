import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/i23lnjb1f.css';
import '../../css/i/ia741-rbv.css';
import '../../css/v/vgefm5bwn.css';
import '../../css/v/v-a0ce1dh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="i23lnjb1f"/><path class="ia741-rbv"/><path class="vgefm5bwn"/><path class="v-a0ce1dh"/></g>`,
		"fallback": "matita:paintbrush-vertical",
	});
}

export default Component;
