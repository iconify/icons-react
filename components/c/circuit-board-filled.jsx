import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/m/mnb_nebwp.css';
import '../../css/m/mrey9k1kl.css';
import '../../css/x/xzax31b2b.css';
import '../../css/v/vj9cqvb3f.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVGiwPE5dLp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="mnb_nebwp"/><path class="mrey9k1kl"/><path class="xzax31b2b"/><path class="vj9cqvb3f"/></mask><g mask="url(#SVGiwPE5dLp)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g></g>`,
		"fallback": "kineticons:circuit-board-filled",
	});
}

export default Component;
