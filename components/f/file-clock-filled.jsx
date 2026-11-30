import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/m/mok66-bhn.css';
import '../../css/b/b-zxejkbt.css';
import '../../css/i/iw010m32a.css';
import '../../css/v/vvsacmbvm.css';
import '../../css/h/h7el7udao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGgRI8nbRl" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/><path class="mok66-bhn"/></mask><g mask="url(#SVGgRI8nbRl)"><path class="b-zxejkbt"/><path class="iw010m32a"/><path class="vvsacmbvm"/></g><path class="h7el7udao"/></g>`,
		"fallback": "kineticons:file-clock-filled",
	});
}

export default Component;
