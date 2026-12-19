import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/x/x6m3be-jg.css';
import '../../css/t/tg5njgmdr.css';
import '../../css/i/i4whdjb1f.css';
import '../../css/j/jjvm6fbdw.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/f/f1xqzkk3e.css';
import '../../css/w/wxwja817n.css';
import '../../css/z/zac4wtb1e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="x6m3be-jg"/><path class="tg5njgmdr"/><path class="i4whdjb1f"/><path class="jjvm6fbdw"/></g><path class="g7faa2bnd"/><path class="f1xqzkk3e"/><path class="wxwja817n"/><path class="zac4wtb1e"/></g>`,
		"fallback": "fmicon:grid-3-duotone",
	});
}

export default Component;
