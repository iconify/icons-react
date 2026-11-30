import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/ud0-s17wu.css';
import '../../css/w/wcz3nkbzp.css';
import '../../css/c/cwr3bm00y.css';
import '../../css/l/lxcvytbme.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGz9TpTcfM" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ud0-s17wu"/></mask><g mask="url(#SVGz9TpTcfM)"><path class="wcz3nkbzp"/><path class="cwr3bm00y"/></g><path class="lxcvytbme"/></g>`,
		"fallback": "kineticons:map-pinned-filled",
	});
}

export default Component;
