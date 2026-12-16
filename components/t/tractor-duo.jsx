import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kn2qtbvlp.css';
import '../../css/c/ca6224bee.css';
import '../../css/t/to9pi7bzr.css';
import '../../css/a/aebdvsb1k.css';
import '../../css/t/tm_swsbqu.css';
import '../../css/q/q74p0_tsu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kn2qtbvlp"/><path class="ca6224bee"/><path class="to9pi7bzr wm-a"/><path class="aebdvsb1k"/><path class="tm_swsbqu"/><path class="q74p0_tsu wm-a"/></g>`,
		"fallback": "withicons:tractor-duo",
	});
}

export default Component;
