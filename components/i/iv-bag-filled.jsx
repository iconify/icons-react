import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/a/ao4qscr6i.css';
import '../../css/t/t3zdqqbcq.css';
import '../../css/x/xmffibc1b.css';
import '../../css/l/l536ywbba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGE4D0LdGb" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ao4qscr6i"/></mask><g mask="url(#SVGE4D0LdGb)"><path class="t3zdqqbcq"/><path class="xmffibc1b"/></g><path class="l536ywbba"/></g>`,
		"fallback": "kineticons:iv-bag-filled",
	});
}

export default Component;
