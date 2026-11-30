import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/oj0m1ibbx.css';
import '../../css/i/i9nhnva_s.css';
import '../../css/s/s63jgccth.css';
import '../../css/x/x7ofkybjj.css';
import '../../css/m/m0w9ellyr.css';
import '../../css/i/irrffbcbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGEISwbbmJ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="oj0m1ibbx"/><path class="i9nhnva_s"/><path class="s63jgccth"/><path class="x7ofkybjj"/></mask><g mask="url(#SVGEISwbbmJ)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g></g>`,
		"fallback": "kineticons:panel-right-dashed-filled",
	});
}

export default Component;
