import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/z/zo9a0n59x.css';
import '../../css/c/cio6uybwj.css';
import '../../css/f/f_a0dvb7p.css';
import '../../css/q/qnseijaqk.css';
import '../../css/q/qqd0umb2r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGYoOdpG9x" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="zo9a0n59x"/><path class="cio6uybwj"/><path class="f_a0dvb7p"/></mask><g mask="url(#SVGYoOdpG9x)"><path class="qnseijaqk"/><path class="qqd0umb2r"/></g></g>`,
		"fallback": "kineticons:package-filled",
	});
}

export default Component;
