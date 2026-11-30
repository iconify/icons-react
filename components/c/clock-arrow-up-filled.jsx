import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/h/h7hz4r-jt.css';
import '../../css/p/p0mg77atb.css';
import '../../css/w/wtl4ombtk.css';
import '../../css/p/p5nbenooe.css';
import '../../css/z/z-30h4ban.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGY3gjteAQ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="h7hz4r-jt"/></mask><g mask="url(#SVGY3gjteAQ)"><path class="p0mg77atb"/></g><path class="wtl4ombtk"/><path class="p5nbenooe"/><path class="z-30h4ban"/></g>`,
		"fallback": "kineticons:clock-arrow-up-filled",
	});
}

export default Component;
