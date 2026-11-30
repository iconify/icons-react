import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/y/yohzwretz.css';
import '../../css/k/khjga4-4m.css';
import '../../css/y/yrnkies_t.css';
import '../../css/l/lbhiqfbaz.css';
import '../../css/e/eaeikac4v.css';
import '../../css/t/th36u_5kq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGNJgMqb3L" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="yohzwretz"/><path class="khjga4-4m"/><path class="yrnkies_t"/></mask><g mask="url(#SVGNJgMqb3L)"><path class="lbhiqfbaz"/><path class="eaeikac4v"/></g><path class="th36u_5kq"/></g>`,
		"fallback": "kineticons:tickets-filled",
	});
}

export default Component;
