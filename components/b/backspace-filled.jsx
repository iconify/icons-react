import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/urfpzmlog.css';
import '../../css/b/b6j0py90o.css';
import '../../css/p/pex50wbsi.css';
import '../../css/n/n_oazkbgu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGkHg9xc0g" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="urfpzmlog"/><path class="b6j0py90o"/></mask><g mask="url(#SVGkHg9xc0g)"><path class="pex50wbsi"/><path class="n_oazkbgu"/></g></g>`,
		"fallback": "kineticons:backspace-filled",
	});
}

export default Component;
