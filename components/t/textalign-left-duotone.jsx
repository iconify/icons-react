import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/lve9hubbw.css';
import '../../css/i/i3b2rcg4v.css';
import '../../css/p/p5yhjj79m.css';
import '../../css/e/e13af0b9p.css';
import '../../css/a/ai66_pb8h.css';
import '../../css/u/unm6d_bdj.css';
import '../../css/s/s6snqwbmn.css';
import '../../css/y/ymt66slrg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="lve9hubbw"/><path class="i3b2rcg4v"/><path class="p5yhjj79m"/><path class="e13af0b9p"/></g><path class="ai66_pb8h"/><path class="unm6d_bdj"/><path class="s6snqwbmn"/><path class="ymt66slrg"/></g>`,
		"fallback": "fmicon:textalign-left-duotone",
	});
}

export default Component;
