import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m_5xd87oo.css';
import '../../css/v/vx34qxbip.css';
import '../../css/n/n324vqbct.css';
import '../../css/l/ln-gcjegv.css';
import '../../css/i/inkf2wrjf.css';
import '../../css/x/xiatxuu8v.css';
import '../../css/d/d-59v3ndf.css';
import '../../css/r/rrugz3rje.css';
import '../../css/n/n80qa28qv.css';
import '../../css/y/ytseb2vqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="m_5xd87oo"/><path class="vx34qxbip"/><path class="n324vqbct"/><path class="ln-gcjegv"/><path class="inkf2wrjf"/><path class="xiatxuu8v"/><path class="d-59v3ndf"/><path class="rrugz3rje"/><path class="n80qa28qv"/><path class="ytseb2vqv"/></g>`,
		"fallback": "kineticons:cloud-settings-filled",
	});
}

export default Component;
