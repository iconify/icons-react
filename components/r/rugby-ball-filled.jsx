import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/cbrydfv-t.css';
import '../../css/w/w607roban.css';
import '../../css/p/pei12n1-u.css';
import '../../css/w/wu2d0yzfv.css';
import '../../css/p/p1v0r6zym.css';
import '../../css/q/q22ybybsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGwVXw3bbp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="cbrydfv-t"/><path class="w607roban"/><path class="pei12n1-u"/><path class="wu2d0yzfv"/></mask><g mask="url(#SVGwVXw3bbp)"><path class="p1v0r6zym"/><path class="q22ybybsc"/></g></g>`,
		"fallback": "kineticons:rugby-ball-filled",
	});
}

export default Component;
