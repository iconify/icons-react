import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/d/dkezsgbyc.css';
import '../../css/c/co6f9obls.css';
import '../../css/k/kgl0dg6fm.css';
import '../../css/f/fivqup23l.css';
import '../../css/q/q2x1e72xa.css';
import '../../css/m/mfltkybfx.css';
import '../../css/g/g3aw6f18y.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVGjC31ybyE" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="dkezsgbyc"/><path class="co6f9obls"/><path class="kgl0dg6fm"/><path class="fivqup23l"/><path class="q2x1e72xa"/><path class="mfltkybfx"/><path class="g3aw6f18y"/></mask><g mask="url(#SVGjC31ybyE)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g></g>`,
		"fallback": "kineticons:brick-wall-filled",
	});
}

export default Component;
