import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/agk3l_g6b.css';
import '../../css/j/jbyz9qbvd.css';
import '../../css/b/b9cwigqvq.css';
import '../../css/n/npmmbhbnn.css';
import '../../css/f/f-c80ro0i.css';
import '../../css/s/stui2mbih.css';
import '../../css/m/mvv_gchap.css';
import '../../css/h/hnggdwb2f.css';
import '../../css/n/n1mjunbsu.css';
import '../../css/j/jxtjktpbg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGuYzKAJST" x1="0" x2="0" y1="0" y2="1"><stop class="agk3l_g6b"/><stop offset="1" class="jbyz9qbvd"/></linearGradient><linearGradient id="SVGd5aRCbNH" x1="0" x2="0" y1="0" y2="1"><stop class="b9cwigqvq"/><stop offset="1" class="npmmbhbnn"/></linearGradient><linearGradient id="SVGyLy6vdEJ" x1="0" x2="0" y1="0" y2=".6"><stop class="f-c80ro0i"/><stop offset="1" class="stui2mbih"/></linearGradient><path id="SVGagyZIdWe" class="mvv_gchap"/><path id="SVGVIWRSdhY" class="hnggdwb2f"/><mask id="SVGIE2ligRd" width="32" height="32" x="-4" y="-4" maskUnits="userSpaceOnUse"><use href="#SVGagyZIdWe" class="n1mjunbsu"/></mask></defs><use fill="url(#SVGd5aRCbNH)" href="#SVGagyZIdWe"/><g mask="url(#SVGIE2ligRd)"><use stroke="url(#SVGyLy6vdEJ)" href="#SVGagyZIdWe" class="jxtjktpbg"/></g><use fill="url(#SVGuYzKAJST)" href="#SVGVIWRSdhY"/></g>`,
		"fallback": "fmicon-color:eye-glass",
	});
}

export default Component;
