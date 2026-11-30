import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/v/v6kl_2bdt.css';
import '../../css/b/b5xdpxbsc.css';
import '../../css/f/f2el4db6m.css';
import '../../css/r/rz_fjsbrj.css';
import '../../css/a/akpa90bnu.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGZTVcpHJV" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="v6kl_2bdt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="b5xdpxbsc"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="f2el4db6m"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rz_fjsbrj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="akpa90bnu"/></g></mask><rect mask="url(#SVGZTVcpHJV)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:moped-filled",
	});
}

export default Component;
